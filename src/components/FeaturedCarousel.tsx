"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ArrowRight, ShoppingCart, Gauge } from "lucide-react";
import { BIKES, peso, type Bike } from "@/data/bikes";
import { useStore } from "@/store/StoreContext";
import { SectionHead, stagger } from "./Reveal";

const FEATURED_IDS = ["pcx160", "adv160", "sniper", "nmax", "raider", "click160"];
const FEATURED: Bike[] = FEATURED_IDS.map((id) => BIKES.find((b) => b.id === id)!).filter(Boolean);
const N = FEATURED.length;

function circularOffset(i: number, active: number) {
  const raw = i - active;
  return raw - N * Math.round(raw / N);
}

export default function FeaturedCarousel() {
  const { setSelected, addToCart, setCartOpen } = useStore();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stageW, setStageW] = useState(1200);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((dir: 1 | -1) => setActive((a) => (a + dir + N) % N), []);
  const bike = FEATURED[active];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStageW(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 4500);
    return () => clearInterval(t);
  }, [paused, go, active]);

  const slideW = Math.min(720, Math.max(270, stageW * 0.82));
  const spacing = slideW * (stageW < 640 ? 0.74 : 0.58);
  const stageH = slideW * 0.62 + 24;

  return (
    <section
      id="featured"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-royal via-royal to-royal-dark py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <div className="absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,black,transparent)]" />
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[130px]" />

      {/* giant backdrop brand word */}
      <AnimatePresence mode="wait">
        <motion.p
          key={bike.id}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-16 select-none text-center font-display text-[19vw] font-bold uppercase leading-none text-white/[0.05]"
        >
          {bike.brand}
        </motion.p>
      </AnimatePresence>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker="Handpicked for you" title="Featured" accent="Motorcycles" sub="Our best-selling, newest and most-loved rides — showcased in 3D. Drag, swipe or use the arrows to explore." />
          <div className="flex items-center gap-3 pb-1">
            <span className="mr-2 font-display text-lg font-bold tracking-widest text-white">
              {String(active + 1).padStart(2, "0")} <span className="text-white/60">/ {String(N).padStart(2, "0")}</span>
            </span>
            <button onClick={() => go(-1)} aria-label="Previous featured motorcycle" className="grid h-13 w-13 place-items-center rounded-full bg-brand p-3.5 text-ink shadow-lg shadow-brand/40 transition hover:bg-royal hover:text-white active:scale-90">
              <ChevronLeft size={22} />
            </button>
            <button onClick={() => go(1)} aria-label="Next featured motorcycle" className="grid h-13 w-13 place-items-center rounded-full bg-brand p-3.5 text-ink shadow-lg shadow-brand/40 transition hover:bg-royal hover:text-white active:scale-90">
              <ChevronRight size={22} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* 3D stage */}
      <div
        ref={stageRef}
        className="relative mx-auto mt-6 w-full max-w-7xl touch-pan-y select-none overflow-hidden px-0"
        style={{ height: stageH, perspective: 1400 }}
        onPointerDown={(e) => { touchX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (touchX.current == null) return;
          const dx = e.clientX - touchX.current;
          if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {/* floor glow/shadow */}
        <motion.div
          key={`floor-${bike.id}`}
          initial={{ opacity: 0.4, scaleX: 0.8 }}
          animate={{ opacity: 0.85, scaleX: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-1 left-1/2 h-9 -translate-x-1/2 rounded-[100%] bg-royal-dark/80 blur-2xl"
          style={{ width: slideW * 0.72 }}
        />
        <div className="absolute bottom-3 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/50 to-transparent" />

        {FEATURED.map((b, i) => {
          const off = circularOffset(i, active);
          const abs = Math.abs(off);
          const isActive = off === 0;
          return (
            <div key={b.id} className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ zIndex: 20 - abs }}>
            <motion.div
              animate={{
                x: off * spacing,
                z: -abs * 140,
                rotateY: Math.max(-2, Math.min(2, off)) * -34,
                scale: 1 - Math.min(abs, 3) * 0.15,
                opacity: abs > 2 ? 0 : 1 - abs * 0.3,
                transformPerspective: 1400,
              }}
              transition={{ type: "spring", stiffness: 110, damping: 20, mass: 0.9 }}
              style={{ width: slideW, transformStyle: "preserve-3d", pointerEvents: abs > 2 ? "none" : "auto" }}
              className="cursor-pointer"
              onClick={() => { if (!isActive) setActive(i); }}
              aria-hidden={!isActive}
            >
              <div
                className={`relative overflow-hidden rounded-[1.8rem] ring-1 transition-shadow duration-500 ${isActive ? "shadow-[0_45px_90px_-20px_rgba(9,14,69,0.75)] ring-white/25" : "shadow-[0_25px_50px_-15px_rgba(9,14,69,0.6)] ring-white/10"}`}
                style={{ aspectRatio: "16/10", transform: "translateZ(0)" }}
              >
                <Image src={b.image} alt={b.name} fill sizes="(max-width:768px) 82vw, 720px" className="object-cover" priority={isActive} />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/95 via-royal-dark/25 to-transparent" />
                {/* distance dim */}
                <div className="absolute inset-0 bg-royal-dark transition-opacity duration-500" style={{ opacity: abs * 0.32 }} />
                <span className="absolute inset-0 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" style={{ width: "45%" }} />

                <span className="clip-tag absolute left-0 top-4 bg-brand px-4 py-1.5 font-display text-sm font-bold uppercase tracking-wider text-ink shadow-lg">
                  {b.tag ?? "Featured"}
                </span>
                <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-royal-dark/80 px-3 py-1.5 text-sm font-bold text-white backdrop-blur">
                  <Star size={14} className="fill-amber-400 text-amber-400" /> {b.rating}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-brand-light">{b.brand} · {b.type}</p>
                  <h3 className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.95] text-white">{b.name}</h3>

                  {isActive && (
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.45 }}>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-white">
                        <span className="flex items-center gap-1.5"><Gauge size={15} className="text-brand" /> {b.cc} · {b.transmission}</span>
                        <span>{b.fuel}</span>
                      </div>
                      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                        <div className="flex items-end gap-5">
                          <p><span className="block text-[9px] font-bold tracking-[0.22em] uppercase text-white">SRP</span><span className="font-display text-2xl sm:text-3xl font-bold leading-none text-white">{peso(b.price)}</span></p>
                          <p><span className="block text-[9px] font-bold tracking-[0.22em] uppercase text-white">Downpayment</span><span className="font-display text-2xl sm:text-3xl font-bold leading-none text-brand">{peso(b.downpayment)}</span></p>
                          <p className="hidden sm:block"><span className="block text-[9px] font-bold tracking-[0.22em] uppercase text-white">Monthly</span><span className="font-display text-2xl sm:text-3xl font-bold leading-none text-white">{peso(b.monthly)}</span></p>
                        </div>
                        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                          <button onClick={() => setSelected(b)} className="group flex items-center gap-1.5 rounded-full bg-white px-4 sm:px-5 py-2.5 text-sm font-bold text-ink shadow-lg transition hover:bg-brand active:scale-95">
                            Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                          </button>
                          <button onClick={() => { addToCart(b); setCartOpen(true); }} className="flex items-center gap-1.5 rounded-full bg-brand px-4 sm:px-5 py-2.5 text-sm font-bold text-ink shadow-lg shadow-brand/40 transition hover:bg-royal hover:text-white active:scale-95">
                            <ShoppingCart size={15} /> Reserve
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
            </div>
          );
        })}
      </div>

      {/* dots + progress */}
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-4 px-5">
        <div className="flex items-center gap-2">
          {FEATURED.map((b, i) => (
            <button key={b.id} onClick={() => setActive(i)} aria-label={`Go to ${b.name}`} className="grid h-7 place-items-center">
              <motion.span animate={{ width: i === active ? 42 : 10 }} transition={{ type: "spring", stiffness: 320, damping: 26 }} className={`block h-2 rounded-full ${i === active ? "bg-brand" : "bg-white/35 hover:bg-white"}`} />
            </button>
          ))}
        </div>
        <div className="h-[3px] w-44 overflow-hidden rounded-full bg-white/20">
          {!paused && (
            <motion.div key={active} initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 4.5, ease: "linear" }} className="h-full bg-brand" />
          )}
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={bike.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="text-sm font-semibold text-white">
            {bike.brand} {bike.name} — {peso(bike.monthly)}/mo
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}
