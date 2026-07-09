import { motion } from "framer-motion";

/* Scroll-triggered reveal — respects reduced-motion via framer-motion defaults */
export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Small eyebrow label used above section titles */
export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-primary">
      <span className="h-px w-6 bg-primary/50" />
      {children}
    </span>
  );
}

/* Botanical line-art accent — pure SVG, scales cleanly, no raster assets */
export function Botanical({ className = "" }) {
  return (
    <svg viewBox="0 0 120 200" fill="none" className={className} aria-hidden="true">
      <path
        d="M60 195V40"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[...Array(6)].map((_, i) => {
        const y = 150 - i * 22;
        return (
          <g key={i} opacity={0.9 - i * 0.06}>
            <path
              d={`M60 ${y}C42 ${y - 4} 30 ${y - 16} 26 ${y - 30}C44 ${y - 26} 56 ${y - 14} 60 ${y}`}
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d={`M60 ${y}C78 ${y - 4} 90 ${y - 16} 94 ${y - 30}C76 ${y - 26} 64 ${y - 14} 60 ${y}`}
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        );
      })}
      <circle cx="60" cy="34" r="6" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/*
 * Gradient art panel used in place of photography — guaranteed to render
 * (no network dependency) while reading as premium, calm imagery.
 */
export function ArtPanel({ tone = "blush", className = "", children }) {
  const tones = {
    blush:
      "radial-gradient(120% 90% at 20% 15%, #FBE4EC 0%, transparent 55%), radial-gradient(120% 90% at 85% 90%, #E7DBF3 0%, transparent 55%), linear-gradient(135deg, #FCEFF4 0%, #F3E7F0 100%)",
    lavender:
      "radial-gradient(120% 90% at 80% 10%, #E7DBF3 0%, transparent 55%), radial-gradient(120% 90% at 10% 90%, #FBE4EC 0%, transparent 55%), linear-gradient(135deg, #EFE9F7 0%, #F6ECF2 100%)",
    sage:
      "radial-gradient(120% 90% at 15% 20%, #E4EEE3 0%, transparent 55%), radial-gradient(120% 90% at 90% 85%, #F5E9EE 0%, transparent 55%), linear-gradient(135deg, #EDF1EA 0%, #F4ECEF 100%)",
    gold:
      "radial-gradient(120% 90% at 80% 20%, #F1E4CE 0%, transparent 55%), radial-gradient(120% 90% at 10% 90%, #F5E1EA 0%, transparent 55%), linear-gradient(135deg, #F6EFE3 0%, #F4E9EF 100%)",
  };
  return (
    <div
      className={`grain relative overflow-hidden ${className}`}
      style={{ background: tones[tone] ?? tones.blush }}
    >
      {children}
    </div>
  );
}
