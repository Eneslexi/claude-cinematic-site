import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer, RenderPass, EffectPass, BloomEffect, KernelSize } from "postprocessing";

/*
 * Dotted rotating globe (points on a lat/long grid). Neon violet→cyan gradient,
 * additive glow + bloom. An opaque inner sphere occludes back-facing dots so it
 * reads as a solid globe. Visibility-gated for performance (only renders while
 * on-screen and the tab is visible).
 */
export default function Globe({ isActive, getScroll } = {}) {
  const mountRef = useRef(null);
  const isActiveRef = useRef(isActive);
  const getScrollRef = useRef(getScroll);
  isActiveRef.current = isActive;
  getScrollRef.current = getScroll;

  useEffect(() => {
    const mount = mountRef.current;
    const w = () => mount.clientWidth;
    const h = () => mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w() / h(), 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(w(), h());
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.z = 0.41; // ~23° axial tilt
    scene.add(group);

    const R = 2;

    // Opaque inner sphere hides the back-side dots -> solid globe look
    const occ = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.985, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x04050a })
    );
    group.add(occ);

    // --- Lat/long dot grid (evenly spaced) ---
    const positions = [];
    const colors = [];
    const cCyan = new THREE.Color("#12d6df");
    const cViolet = new THREE.Color("#7c5cff");
    const latStep = 4; // degrees
    for (let lat = -84; lat <= 84; lat += latStep) {
      const latRad = (lat * Math.PI) / 180;
      const ringR = Math.cos(latRad);
      const n = Math.max(1, Math.round(96 * ringR)); // fewer dots near poles
      for (let k = 0; k < n; k++) {
        const lon = (k / n) * Math.PI * 2;
        const x = R * ringR * Math.cos(lon);
        const y = R * Math.sin(latRad);
        const z = R * ringR * Math.sin(lon);
        positions.push(x, y, z);
        const t = y / R * 0.5 + 0.5;
        const c = cCyan.clone().lerp(cViolet, t);
        colors.push(c.r, c.g, c.b);
      }
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const dots = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.032,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    group.add(dots);

    // A few orbiting spark particles for depth
    const orbitN = 120;
    const oPos = new Float32Array(orbitN * 3);
    for (let i = 0; i < orbitN; i++) {
      const r = R + 0.4 + Math.random() * 1.6;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      oPos[i * 3] = r * Math.sin(b) * Math.cos(a);
      oPos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a);
      oPos[i * 3 + 2] = r * Math.cos(b);
    }
    const oGeo = new THREE.BufferGeometry();
    oGeo.setAttribute("position", new THREE.BufferAttribute(oPos, 3));
    const orbit = new THREE.Points(
      oGeo,
      new THREE.PointsMaterial({ color: 0xbfa8ff, size: 0.02, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    scene.add(orbit);

    // --- Bloom postprocessing ---
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(
      new EffectPass(
        camera,
        new BloomEffect({ intensity: 1.3, luminanceThreshold: 0.1, luminanceSmoothing: 0.4, kernelSize: KernelSize.MEDIUM })
      )
    );

    // --- Mouse parallax ---
    let mx = 0, my = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    const clock = new THREE.Clock();
    let raf = null;
    let running = false;
    let smoothScroll = 0; // scroll-sürülen dönüş (yumuşatılmış)

    const loop = () => {
      // Görünmez ise çizme (perf)
      if (isActiveRef.current && !isActiveRef.current()) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const t = clock.getElapsedTime();
      // Dünya SCROLL ile döner. getScroll verilirse onu kullan (pinned deck), yoksa rect.
      let raw;
      if (getScrollRef.current) {
        raw = Math.min(1, Math.max(0, getScrollRef.current()));
      } else {
        const rect = mount.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        raw = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      }
      smoothScroll += (raw - smoothScroll) * 0.06;

      group.rotation.y = t * 0.04 + smoothScroll * Math.PI * 1.5;
      orbit.rotation.y = -t * 0.02 - smoothScroll * Math.PI * 0.9;
      orbit.rotation.x = smoothScroll * Math.PI * 0.4;
      camera.position.x += (mx * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (-my * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      composer.render();
      raf = requestAnimationFrame(loop);
    };

    // --- Visibility gating (perf) ---
    let onScreen = false;
    const start = () => {
      if (running || document.hidden || !onScreen) return;
      running = true;
      clock.start();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      clock.stop();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start();
        else stop();
      },
      { threshold: 0.01 }
    );
    io.observe(mount);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const onResize = () => {
      camera.aspect = w() / h();
      camera.updateProjectionMatrix();
      renderer.setSize(w(), h());
      composer.setSize(w(), h());
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pGeo.dispose();
      oGeo.dispose();
      occ.geometry.dispose();
      occ.material.dispose();
      if (renderer.domElement.parentNode) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" />;
}
