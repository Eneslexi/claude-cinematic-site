import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer, RenderPass, EffectPass, BloomEffect, KernelSize } from "postprocessing";

export default function Scene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const w = () => mount.clientWidth;
    const h = () => mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w() / h(), 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(w(), h());
    mount.appendChild(renderer.domElement);

    // --- Ana obje: metalik torus knot ---
    const geo = new THREE.TorusKnotGeometry(1.25, 0.42, 180, 24, 2, 3);
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#8b5cff"),
      metalness: 1,
      roughness: 0.18,
      emissive: new THREE.Color("#12d6df"),
      emissiveIntensity: 0.12,
    });
    const knot = new THREE.Mesh(geo, mat);
    scene.add(knot);

    // --- Işıklar ---
    scene.add(new THREE.AmbientLight(0x404060, 1.2));
    const l1 = new THREE.PointLight(0x7c5cff, 60, 40);
    l1.position.set(5, 5, 5);
    const l2 = new THREE.PointLight(0x12d6df, 55, 40);
    l2.position.set(-6, -3, 4);
    const l3 = new THREE.PointLight(0xff4db8, 40, 40);
    l3.position.set(0, 4, -6);
    scene.add(l1, l2, l3);

    // --- Parçacık alanı (perf: 1400 -> 700) ---
    const N = 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 6 + Math.random() * 12;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x9a9aff, size: 0.04, transparent: true, opacity: 0.8 })
    );
    scene.add(particles);

    // --- Bloom postprocessing (perf: kernel LARGE -> MEDIUM) ---
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(
      new EffectPass(
        camera,
        new BloomEffect({ intensity: 1.5, luminanceThreshold: 0.15, luminanceSmoothing: 0.4, kernelSize: KernelSize.MEDIUM })
      )
    );

    // --- Fare etkileşimi ---
    let mx = 0, my = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    const clock = new THREE.Clock();
    let raf = null;
    let running = false;

    const loop = () => {
      const t = clock.getElapsedTime();
      knot.rotation.x = t * 0.25;
      knot.rotation.y = t * 0.35;
      particles.rotation.y = t * 0.03;
      camera.position.x += (mx * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-my * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      composer.render();
      raf = requestAnimationFrame(loop);
    };

    // --- Görünürlük yönetimi: yalnızca ekrandayken render et (perf) ---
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
      geo.dispose();
      mat.dispose();
      pGeo.dispose();
      if (renderer.domElement.parentNode) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" />;
}
