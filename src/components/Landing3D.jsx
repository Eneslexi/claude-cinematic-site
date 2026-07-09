import { motion } from "framer-motion";
import Scene from "@/components/Scene";

const line = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.18, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Landing3D() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#050509]">
      {/* 3D sahne arka planda */}
      <Scene />

      {/* vignette / gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#050509_95%)]" />

      {/* üst bar */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute left-0 top-0 z-10 flex w-full items-center justify-between px-8 py-7 md:px-14"
      >
        <span className="text-sm font-semibold tracking-[0.3em] text-white/90">AURORA°</span>
        <span className="hidden gap-8 text-xs tracking-[0.2em] text-white/50 md:flex">
          <span>WORK</span><span>STUDIO</span><span>CONTACT</span>
        </span>
        <span className="text-xs tracking-[0.2em] text-white/50">2026 ©</span>
      </motion.nav>

      {/* merkez içerik */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          variants={line} initial="hidden" animate="show" custom={0}
          className="mb-6 text-xs tracking-[0.5em] text-white/60"
        >
          CLAUDE × THREE.JS
        </motion.p>

        <motion.h1
          variants={line} initial="hidden" animate="show" custom={1}
          className="text-[13vw] font-extrabold leading-[0.85] tracking-tighter text-white md:text-[9vw]"
        >
          CREATIVE
        </motion.h1>
        <motion.h1
          variants={line} initial="hidden" animate="show" custom={2}
          className="bg-gradient-to-r from-[#8b5cff] via-[#12d6df] to-[#ff4db8] bg-clip-text text-[13vw] font-extrabold leading-[0.85] tracking-tighter text-transparent md:text-[9vw]"
        >
          EXPERIENCES
        </motion.h1>

        <motion.p
          variants={line} initial="hidden" animate="show" custom={3}
          className="mt-8 max-w-md text-sm leading-relaxed tracking-wide text-white/60 md:text-base"
        >
          Kod bilmeden, tek bir prompt ile üretilmiş sinematik dijital deneyimler.
        </motion.p>
      </div>

      {/* alt scroll ipucu */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] tracking-[0.4em] text-white/40"
      >
        SCROLL TO EXPLORE
      </motion.div>
    </div>
  );
}
