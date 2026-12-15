"use client";
import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] } }),
};
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp} custom={delay} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

export function SectionHead({ kicker, title, accent, sub, dark = false }: { kicker: string; title: string; accent?: string; sub?: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <motion.p variants={fadeUp} className={`flex items-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase ${dark ? "text-royal" : "text-brand"}`}>
        <span className={`h-[2px] w-10 inline-block ${dark ? "bg-royal" : "bg-brand"}`} /> {kicker}
      </motion.p>
      <motion.h2 variants={fadeUp} custom={1} className={`font-display uppercase leading-[0.95] text-5xl sm:text-6xl lg:text-7xl font-bold mt-4 ${dark ? "text-zinc-900" : "text-white"}`}>
        {title} {accent && <span className={dark ? "text-royal" : "text-brand"}>{accent}</span>}
      </motion.h2>
      {sub && <motion.p variants={fadeUp} custom={2} className={`mt-5 text-base leading-relaxed ${dark ? "text-zinc-600" : "text-white"}`}>{sub}</motion.p>}
    </div>
  );
}
