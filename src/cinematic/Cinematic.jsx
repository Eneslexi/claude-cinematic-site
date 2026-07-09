import { useRef, useMemo, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Lenis from "lenis";
import Globe from "@/components/Globe";
import ShaderBackground from "@/components/ShaderBackground";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";
import { Botanical } from "@/spa/ui";

/* Neon glow palette — shared across the whole experience */
const NEON = {
  violet: "#7c5cff",
  cyan: "#12d6df",
  magenta: "#ff4db8",
};

/* =====================================================================
 * Üstteki scroll ilerleme çubuğu
 * ===================================================================== */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-[#7c5cff] via-[#12d6df] to-[#ff4db8]"
    />
  );
}

/* =====================================================================
 * Menü
 * ===================================================================== */
function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <span className="text-sm font-semibold tracking-[0.35em] text-white/90">AURORA°</span>
        <div className="hidden gap-10 text-xs tracking-[0.25em] text-white/50 md:flex">
          <a href="#work" className="transition-colors hover:text-white">İŞLER</a>
          <a href="#studio" className="transition-colors hover:text-white">STÜDYO</a>
          <a href="#contact" className="transition-colors hover:text-white">İLETİŞİM</a>
        </div>
        <a
          href="#contact"
          className="rounded-full border border-white/20 px-5 py-2 text-xs tracking-[0.2em] text-white/80 transition-colors hover:border-white/60 hover:text-white"
        >
          KONUŞALIM
        </a>
      </nav>
    </header>
  );
}

/* =====================================================================
 * 1 · HERO — shader + buharlaşan başlık (ilk kare, kanca)
 * ===================================================================== */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // yumuşak çıkış: hafif zoom + uzun fade
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.92], [1, 0]);
  const overlay = useTransform(scrollYProgress, [0, 1], [0.35, 0.8]);

  const font = useMemo(() => {
    const small = typeof window !== "undefined" && window.innerWidth < 640;
    return { fontFamily: "Inter, sans-serif", fontSize: small ? "40px" : "80px", fontWeight: 800 };
  }, []);

  const fade = {
    hidden: { opacity: 0, y: 30 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.25 + i * 0.18, duration: 1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-black">
      <ShaderBackground className="absolute inset-0 h-full w-full" />
      <motion.div style={{ opacity: overlay }} className="pointer-events-none absolute inset-0 bg-black" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#04050a_95%)]" />

      <motion.div
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.p variants={fade} initial="hidden" animate="show" custom={0}
          className="mb-8 text-[11px] tracking-[0.6em] text-white/70">
          AURORA° — SİNEMATİK WEB STÜDYOSU
        </motion.p>

        <motion.div variants={fade} initial="hidden" animate="show" custom={1}
          className="h-24 w-full max-w-5xl md:h-32">
          <VaporizeTextCycle
            texts={["YARATICI", "SİNEMATİK", "ETKİLEYİCİ", "UNUTULMAZ"]}
            font={font}
            color="rgb(255, 255, 255)"
            spread={5}
            density={5}
            animation={{ vaporizeDuration: 1.8, fadeInDuration: 0.9, waitDuration: 0.5 }}
            direction="left-to-right"
            alignment="center"
            tag={Tag.H1}
          />
        </motion.div>

        <motion.p variants={fade} initial="hidden" animate="show" custom={2}
          className="mt-6 max-w-md text-sm leading-relaxed tracking-wide text-white/70 md:text-base">
          Tek bir prompt ile üretilmiş, uçtan uca sinematik web deneyimleri.
          <br className="hidden sm:block" /> Aşağı kaydır — inanamayacaksın.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] text-white/50">
        KAYDIR
        <motion.span
          animate={{ y: [0, 8] }} transition={{ repeat: Infinity, duration: 0.9, repeatType: "reverse" }}
          className="block h-8 w-px bg-gradient-to-b from-white/70 to-transparent" />
      </motion.div>
    </section>
  );
}

/* =====================================================================
 * Sinematik geçiş sarmalayıcısı — tam-ekran bölümler birbirine zoom +
 * cross-dissolve ile akar (scroll'a bağlı). Blur yok = kayıt akıcı kalır.
 * ===================================================================== */
function Panel({ children, bg = "bg-[#04050a]", id }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // yumuşak & profesyonel: uzun fade, çok ince scale/kayma
  const opacity = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [1.06, 1, 1, 0.98]);
  const y = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], ["5%", "0%", "0%", "-5%"]);
  return (
    <section ref={ref} id={id} className={`relative h-screen w-full overflow-hidden ${bg}`}>
      <motion.div style={{ opacity, scale, y }} className="absolute inset-0">
        {children}
      </motion.div>
    </section>
  );
}

/* =====================================================================
 * 2 · DÜNYA — dönen noktalı küre (Three.js, görünürlükle tetiklenir)
 * ===================================================================== */
function GlobeSection() {
  return (
    <Panel bg="bg-[#04050a]">
      {/* küre arkasındaki atmosfer parıltısı */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c5cff]/15 blur-[120px]" />
      <Globe />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#04050a_92%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-[11px] tracking-[0.5em] text-white/60">
          GLOBAL · GERÇEK ZAMANLI 3D
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-4 text-5xl font-extrabold tracking-tighter text-white md:text-7xl">
          Dünyanın <span className="bg-gradient-to-r from-[#12d6df] to-[#7c5cff] bg-clip-text text-transparent">her yerinde</span>
        </motion.h2>
      </div>
    </Panel>
  );
}

/* =====================================================================
 * 2.5 · ZEN — dikey botanik "nefes" anı (spa'dan gelen SVG, neon'a boyandı)
 * ===================================================================== */
function ZenSection() {
  return (
    <Panel bg="bg-[#04050a]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#12d6df]/10 blur-[130px]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-[11px] tracking-[0.5em] text-white/55">
          DENGE & DETAY
        </motion.p>
        <motion.div
          animate={{ rotate: [-2.5, 2.5], y: [0, -14] }}
          transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 0 22px rgba(124,92,255,0.55))" }}
        >
          <Botanical className="h-[56vh] w-auto text-[#12d6df]" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-10 max-w-md font-serif text-2xl italic leading-snug text-white/75 md:text-3xl">
          Karmaşanın ortasında, nefes alan bir boşluk.
        </motion.p>
      </div>
    </Panel>
  );
}

/* =====================================================================
 * 3 · STATEMENT — shader + buharlaşan yazı (verdiğin diğer bileşen)
 * ===================================================================== */
function Statement() {
  const font = useMemo(() => {
    const small = typeof window !== "undefined" && window.innerWidth < 640;
    return { fontFamily: "Inter, sans-serif", fontSize: small ? "38px" : "76px", fontWeight: 800 };
  }, []);

  return (
    <Panel bg="bg-black">
      <ShaderBackground className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 z-10 flex w-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mb-8 text-[11px] tracking-[0.5em] text-white/70">
          KOD YOK · TASARIM BECERİSİ YOK
        </motion.p>
        <div className="h-24 w-full max-w-5xl md:h-32">
          <VaporizeTextCycle
            texts={["TEK PROMPT", "SIFIR KOD", "SINIRSIZ"]}
            font={font}
            color="rgb(255, 255, 255)"
            spread={5}
            density={5}
            animation={{ vaporizeDuration: 1.8, fadeInDuration: 0.9, waitDuration: 0.5 }}
            direction="left-to-right"
            alignment="center"
            tag={Tag.H2}
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-8 max-w-md text-sm text-white/70">
          Her şey partiküllerine ayrılıp yeniden doğuyor — gerçek zamanlı WebGL.
        </motion.p>
      </div>
    </Panel>
  );
}

/* =====================================================================
 * Deneyim mockup kartı (tarayıcı çerçevesi + neon)
 * ===================================================================== */
function Mockup({ title, tag, tone }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0b12]"
      style={{ boxShadow: `0 30px 90px -20px ${tone}66` }}
    >
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-4 w-40 rounded bg-white/5" />
      </div>
      <div
        className="relative flex h-full flex-col items-center justify-center"
        style={{
          background: `radial-gradient(120% 90% at 30% 10%, ${tone}44 0%, transparent 55%), radial-gradient(120% 90% at 90% 100%, ${tone}2a 0%, transparent 50%), #07080e`,
        }}
      >
        <div className="absolute inset-0 opacity-[0.15]"
          style={{ backgroundImage: "linear-gradient(#ffffff22 1px, transparent 1px), linear-gradient(90deg, #ffffff22 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <span className="relative text-xs tracking-[0.4em] text-white/50">{tag}</span>
        <span className="relative mt-2 text-3xl font-extrabold tracking-tighter text-white md:text-4xl">
          {title}
        </span>
      </div>
    </div>
  );
}

/* =====================================================================
 * 4 · FLYTHROUGH — kartlar derinlikten uçarak geliyor (pinned 3D sahne)
 * ===================================================================== */
const WORK = [
  { title: "KAĞIT UÇAKLAR", tag: "ETKİLEŞİMLİ 3D", tone: NEON.violet, x: "50%", y: "44%" },
  { title: "HARMONİ", tag: "WEBGL DENEYİMİ", tone: NEON.cyan, x: "40%", y: "54%" },
  { title: "MİLYON PARÇA", tag: "ÜRETKEN SANAT", tone: NEON.magenta, x: "58%", y: "42%" },
  { title: "PROMETHEUS", tag: "SİNEMATİK SAHNE", tone: NEON.cyan, x: "45%", y: "56%" },
  { title: "HOGWARTS", tag: "PARTİKÜL DENEYİMİ", tone: NEON.violet, x: "56%", y: "47%" },
  { title: "GİZEM 21", tag: "SİNEMATİK KAYDIRMA", tone: NEON.magenta, x: "50%", y: "50%" },
];

function FlyCard({ item, index, count, progress }) {
  const seg = 1 / count;
  const a = index * seg; // bölüm başı (>=0)
  const b = a + seg; // bölüm sonu (<=1)
  // ÖNEMLİ: tüm giriş aralıkları [0,1] içinde ve kesin artan olmalı — aksi halde
  // framer-motion v12 ScrollTimeline/WAAPI "offsets must be monotonically non-decreasing" hatası verir.
  // derinlikten (uzak/küçük) -> öne (normal) -> yakınlaşıp geçer (büyük)
  const scale = useTransform(progress, [a, a + seg * 0.35, b], [0.3, 1, 1.7]);
  const opacity = useTransform(progress, [a, a + seg * 0.15, a + seg * 0.7, b], [0, 1, 1, 0]);
  const rotate = useTransform(progress, [a, b], [index % 2 ? 9 : -9, index % 2 ? -4 : 4]);

  return (
    <div
      className="absolute w-[78vw] max-w-2xl -translate-x-1/2 -translate-y-1/2"
      style={{ left: item.x, top: item.y }}
    >
      <motion.div style={{ scale, opacity, rotate }} className="will-change-transform">
        <Mockup {...item} />
      </motion.div>
    </div>
  );
}

function Showcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const headScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  // baştan görünür kalsın ki dünya→flythrough geçişinde siyah boşluk olmasın
  const headOpacity = useTransform(scrollYProgress, [0, 0.05, 0.92, 1], [0.4, 0.55, 0.55, 0]);

  return (
    <section id="work" ref={ref} className="relative h-[520vh] bg-[#04050a]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden [perspective:1200px]">
        {/* arkadaki dev sabit başlık (referanstaki gibi) */}
        <motion.h2
          style={{ scale: headScale, opacity: headOpacity }}
          className="pointer-events-none absolute px-6 text-center text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter text-white/70 sm:text-7xl md:text-8xl"
        >
          Yaratıcı<br />Dijital<br />Deneyimler
        </motion.h2>

        {/* uçan kartlar */}
        {WORK.map((item, i) => (
          <FlyCard key={item.title} item={item} index={i} count={WORK.length} progress={scrollYProgress} />
        ))}

        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.4em] text-white/30">
          KAYDIRMAYA DEVAM ET
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
 * 5 · ZOOM — kart tüm ekranı kaplar, neon ışınlar atar (pinned)
 * ===================================================================== */
function ZoomReveal() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.4, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.6], [28, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.6], [-6, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.55, 0.78], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.55, 0.85], [0.9, 1]);
  const labelOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section ref={ref} className="relative h-[320vh] bg-[#04050a]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.p style={{ opacity: labelOpacity }}
          className="absolute top-24 z-20 text-xs tracking-[0.5em] text-white/40">
          KAYDIR — YAKINLAŞ
        </motion.p>
        <motion.div
          style={{ scale, borderRadius: radius, rotate }}
          className="relative h-[70vh] w-[85vw] overflow-hidden"
        >
          <div className="absolute inset-0"
            style={{ background: "radial-gradient(130% 100% at 50% 0%, #241257 0%, transparent 55%), radial-gradient(130% 100% at 50% 100%, #06263a 0%, transparent 55%), #05060c" }} />
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: "linear-gradient(#ffffff18 1px, transparent 1px), linear-gradient(90deg, #ffffff18 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
          {[
            { left: "50%", color: NEON.cyan, delay: 0 },
            { left: "33%", color: NEON.violet, delay: 0.6 },
            { left: "67%", color: NEON.magenta, delay: 1.2 },
          ].map((b, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.25, 0.7] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse", delay: b.delay }}
              className="pointer-events-none absolute top-0 h-full w-[3px] blur-[2px]"
              style={{ left: b.left, background: `linear-gradient(to bottom, transparent, ${b.color}, transparent)` }}
            />
          ))}

          <motion.div style={{ opacity: textOpacity, scale: textScale }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-xs tracking-[0.5em] text-white/50">SIRA SENDE</p>
            <h3 className="mt-4 text-5xl font-extrabold tracking-tighter text-white md:text-8xl">
              YORUMA<br />
              <span className="bg-gradient-to-r from-[#7c5cff] via-[#12d6df] to-[#ff4db8] bg-clip-text text-transparent">
                WEBSITE
              </span>{" "}
              YAZ
            </h3>
            <p className="mt-6 max-w-md text-sm text-white/60">
              Bu siteyi sen de istiyorsan — yoruma <span className="font-semibold text-white">WEBSITE</span> yaz, gerisini bana bırak.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* =====================================================================
 * 6 · KAYAN ŞERİT
 * ===================================================================== */
function Marquee() {
  const items = ["YARATICI", "SİNEMATİK", "WEBGL", "HAREKET", "3D", "ETKİLEYİCİ", "ÖDÜLLÜ"];
  const row = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#04050a] py-10">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 text-4xl font-extrabold tracking-tighter text-white/80 md:text-6xl">
            {w}
            <span className="text-[#7c5cff]">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}

/* =====================================================================
 * 7 · MANİFESTO — kelime kelime beliren (dim → neon), pinned
 * ===================================================================== */
const WORDS =
  "Herkes bir web sitesi üretebilir. Ama çoğu hiçbir şey hissettirmez. Fark, çıktıda değil — kontrolde gizlidir."
    .split(" ");

function ManifestoWord({ word, progress, start, end }) {
  const opacity = useTransform(progress, [start, end], [0.1, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);
  const color = useTransform(
    progress,
    [start, (start + end) / 2, end],
    ["rgba(255,255,255,0.2)", "rgba(201,184,255,1)", "rgba(255,255,255,1)"]
  );
  return (
    <motion.span style={{ opacity, y, color }} className="inline-block">
      {word}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} className="relative h-[280vh] bg-[#04050a]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
        <motion.div
          animate={{ opacity: [0.15, 0.3] }} transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          className="pointer-events-none absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-[#7c5cff] blur-[120px]" />
        <motion.div
          animate={{ opacity: [0.1, 0.25] }} transition={{ duration: 3.5, repeat: Infinity, repeatType: "reverse" }}
          className="pointer-events-none absolute right-1/4 bottom-1/3 h-72 w-72 rounded-full bg-[#12d6df] blur-[120px]" />
        <p className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-3 gap-y-1 text-center text-3xl font-semibold leading-snug tracking-tight sm:text-4xl md:text-5xl">
          {WORDS.map((w, i) => (
            <ManifestoWord
              key={i}
              word={w}
              progress={scrollYProgress}
              start={i / WORDS.length}
              end={i / WORDS.length + 1 / WORDS.length}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

/* =====================================================================
 * 8 · YETENEKLER + İSTATİSTİK
 * ===================================================================== */
function Studio() {
  const caps = [
    { n: "01", t: "3D & WebGL", d: "Three.js, shader ve gerçek zamanlı render ile tarayıcıda sinema." },
    { n: "02", t: "Scroll Koreografisi", d: "Her kaydırışta anlam kazanan, sahnelenmiş geçişler." },
    { n: "03", t: "Hareket Tasarımı", d: "Spring fiziğiyle akıcı, doğal ve kışkırtıcı mikro etkileşimler." },
    { n: "04", t: "Marka Sistemleri", d: "Hissettiren, akılda kalan, tutarlı görsel dünyalar." },
  ];
  const stats = [
    { v: "40+", l: "Deneyim" },
    { v: "12", l: "Ödül" },
    { v: "8M+", l: "Etkileşim" },
    { v: "∞", l: "Merak" },
  ];
  return (
    <section id="studio" className="relative bg-[#04050a] py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
          className="max-w-2xl text-4xl font-extrabold tracking-tighter text-white md:text-6xl"
        >
          Kontrolün olduğu yerde <span className="italic text-white/50">değer</span> vardır.
        </motion.h2>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
          {caps.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group bg-[#06070d] p-10 transition-colors hover:bg-[#0a0b14]"
            >
              <span className="text-xs tracking-[0.3em] text-[#7c5cff]">{c.n}</span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">{c.t}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50">{c.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="bg-gradient-to-r from-[#7c5cff] to-[#12d6df] bg-clip-text text-5xl font-extrabold tracking-tighter text-transparent md:text-6xl">
                {s.v}
              </p>
              <p className="mt-2 text-xs tracking-[0.2em] text-white/40">{s.l.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
 * 9 · CTA + FOOTER
 * ===================================================================== */
function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#04050a] py-40">
      <motion.div
        animate={{ opacity: [0.15, 0.32] }} transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c5cff] blur-[140px]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-xs tracking-[0.5em] text-white/40">
          SIRADAKİ DENEYİM
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="mt-6 text-5xl font-extrabold leading-[0.95] tracking-tighter text-white md:text-8xl">
          Birlikte<br />
          <span className="bg-gradient-to-r from-[#7c5cff] via-[#12d6df] to-[#ff4db8] bg-clip-text text-transparent">inşa edelim.</span>
        </motion.h2>
        <motion.a
          href="mailto:hello@aurora.studio"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold tracking-wide text-black transition-transform hover:scale-105">
          hello@aurora.studio
          <span className="text-lg">→</span>
        </motion.a>
      </div>

      <div className="mx-auto mt-32 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 pt-10 text-xs tracking-[0.2em] text-white/40 md:flex-row md:px-12">
        <span>AURORA° STÜDYO</span>
        <span>CLAUDE × THREE.JS — 2026 ©</span>
      </div>
    </section>
  );
}

/* =====================================================================
 * INTRO DECK — Hero + Dünya aynı SABİT ekranda, scroll'la yerinde
 * cross-dissolve. "Aşağı inme" hissi yok; biri erir, diğeri belirir.
 * ===================================================================== */
function IntroDeck() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Katman opaklıkları (yerinde geçiş)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.32, 0.46], [1, 1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.46], [1, 1.12]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.4], ["0%", "-6%"]);
  const globeOpacity = useTransform(scrollYProgress, [0.4, 0.56, 0.9, 1], [0, 1, 1, 0]);
  const globeScale = useTransform(scrollYProgress, [0.4, 0.6], [1.18, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Görünürlük + scroll-sürülen animasyon (pinned olduğu için rect değil, progress)
  const heroActive = () => heroOpacity.get() > 0.02;
  const globeActive = () => globeOpacity.get() > 0.02;
  const heroScroll = () => Math.min(1, Math.max(0, scrollYProgress.get() / 0.5));
  const globeScroll = () => Math.min(1, Math.max(0, (scrollYProgress.get() - 0.4) / 0.6));

  const font = useMemo(() => {
    const small = typeof window !== "undefined" && window.innerWidth < 640;
    return { fontFamily: "Inter, sans-serif", fontSize: small ? "40px" : "80px", fontWeight: 800 };
  }, []);

  return (
    <section ref={ref} className="relative h-[300vh] bg-[#04050a]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* ---- HERO KATMANI ---- */}
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0 bg-black">
          <ShaderBackground className="absolute inset-0 h-full w-full" isActive={heroActive} getScroll={heroScroll} />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#04050a_95%)]" />
          <motion.div style={{ y: heroTextY }} className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
            <p className="mb-8 text-[11px] tracking-[0.6em] text-white/70">AURORA° — SİNEMATİK WEB STÜDYOSU</p>
            <div className="h-24 w-full max-w-5xl md:h-32">
              <VaporizeTextCycle
                texts={["YARATICI", "SİNEMATİK", "ETKİLEYİCİ", "UNUTULMAZ"]}
                font={font}
                color="rgb(255, 255, 255)"
                spread={5}
                density={5}
                animation={{ vaporizeDuration: 1.8, fadeInDuration: 0.9, waitDuration: 0.5 }}
                direction="left-to-right"
                alignment="center"
                tag={Tag.H1}
              />
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed tracking-wide text-white/70 md:text-base">
              Tek bir prompt ile üretilmiş, uçtan uca sinematik web deneyimleri.
              <br className="hidden sm:block" /> Aşağı kaydır — inanamayacaksın.
            </p>
          </motion.div>
          <motion.div style={{ opacity: cueOpacity }}
            className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] text-white/50">
            KAYDIR
            <motion.span animate={{ y: [0, 8] }} transition={{ repeat: Infinity, duration: 0.9, repeatType: "reverse" }}
              className="block h-8 w-px bg-gradient-to-b from-white/70 to-transparent" />
          </motion.div>
        </motion.div>

        {/* ---- DÜNYA KATMANI ---- */}
        <motion.div style={{ opacity: globeOpacity, scale: globeScale }} className="absolute inset-0 bg-[#04050a]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c5cff]/15 blur-[120px]" />
          <Globe isActive={globeActive} getScroll={globeScroll} />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#04050a_92%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex flex-col items-center px-6 text-center">
            <p className="text-[11px] tracking-[0.5em] text-white/60">GLOBAL · GERÇEK ZAMANLI 3D</p>
            <h2 className="mt-4 text-5xl font-extrabold tracking-tighter text-white md:text-7xl">
              Dünyanın <span className="bg-gradient-to-r from-[#12d6df] to-[#7c5cff] bg-clip-text text-transparent">her yerinde</span>
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =====================================================================
 * SAYFA
 * ===================================================================== */
export default function Cinematic() {
  // Ağır & akıcı momentum scroll — animasyonlar daha uzun/sinematik görünür
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6, // yüksek = daha ağır, geç oturan scroll
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.85, // her tekerlek adımı biraz daha az iner = yavaş, ağır his
      touchMultiplier: 1.2,
      smoothWheel: true,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // --- Sabit arka plan sahnesi: içerik akarken görsel yerinde dönüşür ---
  const heroRef = useRef(null);
  const globeRef = useRef(null);
  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const { scrollYProgress: globeProg } = useScroll({ target: globeRef, offset: ["start end", "end start"] });

  // Arka plan katman opaklıkları — görsel uzun süre kalsın, geç sönsün
  const shaderOpacity = useTransform(heroProg, [0, 0.72, 0.92], [1, 1, 0]);
  const globeOpacity = useTransform(globeProg, [0.1, 0.32, 0.74, 0.94], [0, 1, 1, 0]);

  const shaderActive = () => shaderOpacity.get() > 0.02;
  const globeActive = () => globeOpacity.get() > 0.02;
  const shaderScroll = () => heroProg.get();
  const globeScroll = () => globeProg.get();

  const heroFont = useMemo(() => {
    const small = typeof window !== "undefined" && window.innerWidth < 640;
    return { fontFamily: "Inter, sans-serif", fontSize: small ? "40px" : "80px", fontWeight: 800 };
  }, []);

  return (
    <div className="relative bg-[#04050a] text-white antialiased">
      <ScrollProgress />
      <Nav />

      {/* ===== SABİT ARKA PLAN SAHNESİ (fixed, içerik altında) ===== */}
      <div className="fixed inset-0 z-0">
        <motion.div style={{ opacity: shaderOpacity }} className="absolute inset-0">
          <ShaderBackground className="absolute inset-0 h-full w-full" isActive={shaderActive} getScroll={shaderScroll} />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#04050a_95%)]" />
        </motion.div>
        <motion.div style={{ opacity: globeOpacity }} className="absolute inset-0">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c5cff]/15 blur-[120px]" />
          <Globe isActive={globeActive} getScroll={globeScroll} />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#04050a_92%)]" />
        </motion.div>
      </div>

      {/* ===== AKAN İÇERİK (sabit sahnenin üstünde) ===== */}
      <div className="relative z-10">
        {/* Hero — uzun scroll alanı, yazı sabit (sticky), arka plan yavaşça dalgalanır */}
        <section ref={heroRef} className="relative h-[200vh]">
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6 text-center">
            <motion.p style={{ opacity: shaderOpacity }} className="mb-8 text-[11px] tracking-[0.6em] text-white/70">
              AURORA° — SİNEMATİK WEB STÜDYOSU
            </motion.p>
            <motion.div style={{ opacity: shaderOpacity }} className="h-24 w-full max-w-5xl md:h-32">
              <VaporizeTextCycle
                texts={["YARATICI", "SİNEMATİK", "ETKİLEYİCİ", "UNUTULMAZ"]}
                font={heroFont}
                color="rgb(255, 255, 255)"
                spread={5}
                density={5}
                animation={{ vaporizeDuration: 1.8, fadeInDuration: 0.9, waitDuration: 0.5 }}
                direction="left-to-right"
                alignment="center"
                tag={Tag.H1}
              />
            </motion.div>
            <motion.p style={{ opacity: shaderOpacity }} className="mt-6 max-w-md text-sm leading-relaxed tracking-wide text-white/70 md:text-base">
              Tek bir prompt ile üretilmiş, uçtan uca sinematik web deneyimleri.
              <br className="hidden sm:block" /> Aşağı kaydır — inanamayacaksın.
            </motion.p>
            <motion.div
              style={{ opacity: shaderOpacity }}
              className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] text-white/50">
              KAYDIR
              <motion.span animate={{ y: [0, 8] }} transition={{ repeat: Infinity, duration: 0.9, repeatType: "reverse" }}
                className="block h-8 w-px bg-gradient-to-b from-white/70 to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* Dünya — uzun scroll alanı, yazı sabit, dünya yavaşça döner */}
        <section ref={globeRef} className="relative h-[180vh]">
          <div className="sticky top-0 flex h-screen flex-col items-center px-6 pt-[16vh] text-center">
            <motion.div style={{ opacity: globeOpacity }}>
              <p className="text-[11px] tracking-[0.5em] text-white/60">GLOBAL · GERÇEK ZAMANLI 3D</p>
              <h2 className="mt-4 text-5xl font-extrabold tracking-tighter text-white md:text-7xl">
                Dünyanın <span className="bg-gradient-to-r from-[#12d6df] to-[#7c5cff] bg-clip-text text-transparent">her yerinde</span>
              </h2>
            </motion.div>
          </div>
        </section>

        <Showcase />
        <ZoomReveal />
        <Marquee />
        <Manifesto />
        <Studio />
        <Contact />
      </div>
    </div>
  );
}
