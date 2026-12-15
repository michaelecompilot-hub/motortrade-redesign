"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight, Gauge, Fuel, Cog, BadgeCheck, Star } from "lucide-react";
import { BIKES, BRANDS, TYPES, peso } from "@/data/bikes";
import { useStore, scrollToShop } from "@/store/StoreContext";

const heroBikes = BIKES.filter((b) => b.featured);

export default function Hero() {
  const { setFilter, setSelected } = useStore();
  const [idx, setIdx] = useState(0);
  const [type, setType] = useState("Regular Bike");
  const [brand, setBrand] = useState("All");
  const bike = heroBikes[idx];

  const { scrollY } = useScroll();
  const yImg = useTransform(scrollY, [0, 700], [0, 90]);
  const yText = useTransform(scrollY, [0, 700], [0, -50]);
  const opacity = useTransform(scrollY, [0, 650], [1, 0.25]);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroBikes.length), 4500);
    return () => clearInterval(t);
  }, []);

  const findMine = () => { setFilter({ type, brand }); scrollToShop(); };

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-royal via-royal to-royal-dark pt-[132px] md:pt-[150px]">
      {/* backdrop */}
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_60%_35%,black,transparent)]" />
      <div className="absolute -top-32 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-brand/25 blur-[140px]" />
      <div className="absolute bottom-0 left-[-8%] h-96 w-96 rounded-full bg-brand/10 blur-[120px]" />
      <div className="absolute inset-x-0 top-24 h-40 bg-speed opacity-60 [mask-image:linear-gradient(to_right,transparent,black_30%,black_70%,transparent)]" />
      <motion.p style={{ opacity }} className="pointer-events-none absolute right-4 top-36 hidden xl:block font-display text-[11rem] font-bold uppercase leading-none text-stroke select-none">Ka-{`MOTO`}</motion.p>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Copy */}
          <motion.div style={{ y: yText }}>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.28em] uppercase text-brand-light">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulse" /> Philippines&apos; #1 Motorcycle Dealer
            </motion.div>

            <h1 className="mt-6 font-display font-bold uppercase leading-[0.88] text-[clamp(3.2rem,8vw,6.2rem)]">
              {["Hanapin ang", "motor na"].map((line, i) => (
                <span key={line} className="block overflow-hidden"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.12 + i * 0.12, ease: [0.22, 1, 0.36, 1] }} className="block">{line}</motion.span></span>
              ))}
              <span className="block overflow-hidden"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }} className="block text-brand italic">swak sa&apos;yo!</motion.span></span>
            </h1>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white">
              Brand-new Honda, Yamaha, Suzuki, Kawasaki &amp; more — with easy, flexible loans, same-day approval and genuine parts. <span className="text-white font-semibold">Motorsiklo sigurado, alaga ka dito.</span>
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }} className="mt-8 flex flex-wrap items-center gap-4">
              <button onClick={scrollToShop} className="group relative overflow-hidden rounded-full bg-brand px-8 py-4 font-display text-lg font-bold uppercase tracking-wide text-ink shadow-xl shadow-brand/40 hover:bg-royal hover:text-white hover:shadow-royal/50 active:scale-95 transition">
                <span className="relative z-10 flex items-center gap-2">Shop Motorcycles <ArrowRight size={19} className="transition-transform group-hover:translate-x-1.5" /></span>
                <span className="absolute inset-0 -translate-x-[130%] bg-white/25 group-hover:animate-shine" style={{ width: "45%" }} />
              </button>
              <a href="#calculator" className="rounded-full border border-white/20 px-8 py-4 font-display text-lg font-bold uppercase tracking-wide text-white hover:border-brand hover:text-brand-light active:scale-95 transition">Loan Calculator</a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white">
              {["800+ dealer branches", "Same-day loan approval", "All-original parts"].map((t) => (
                <span key={t} className="flex items-center gap-2"><BadgeCheck size={16} className="text-brand" /> {t}</span>
              ))}
            </motion.div>
          </motion.div>

          {/* Showcase */}
          <motion.div style={{ y: yImg }} className="relative">
            <div className="absolute inset-0 -rotate-3 rounded-[2rem] bg-gradient-to-br from-brand to-royal opacity-90 shadow-2xl shadow-brand/40" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-coal shadow-2xl">
              <div className="relative aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.div key={bike.id} initial={{ opacity: 0, scale: 1.08, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.97, x: -30 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                    <Image src={bike.image} alt={bike.name} fill sizes="(max-width:1024px) 90vw, 620px" className="object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/90 via-royal-dark/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>
                <span className="clip-tag absolute left-0 top-5 bg-brand px-4 py-1.5 font-display text-sm font-bold uppercase tracking-wider text-ink">{bike.tag}</span>
                <div className="absolute right-4 top-4 flex animate-float items-center gap-1.5 rounded-full bg-royal-dark/75 backdrop-blur px-3 py-1.5 text-sm font-bold"><Star size={14} className="fill-amber-400 text-amber-400" />{bike.rating} <span className="text-white font-medium">({bike.reviews})</span></div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    <motion.div key={bike.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                      <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-brand-light">{bike.brand} · {bike.type}</p>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-none text-white mt-1">{bike.name}</h3>
                      <div className="mt-3 flex items-end justify-between gap-3 flex-wrap">
                        <p><span className="block text-[10px] tracking-[0.25em] uppercase text-white">SRP</span><span className="font-display text-2xl font-bold text-white">{peso(bike.price)}</span> <span className="text-sm text-white">· {peso(bike.monthly)}/mo</span></p>
                        <button onClick={() => setSelected(bike)} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink hover:bg-brand hover:text-ink active:scale-95 transition">View Bike →</button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              {/* spec strip */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-royal-dark/70 text-center">
                {[{ icon: Gauge, v: bike.cc, l: "Engine" }, { icon: Fuel, v: bike.fuel.split("·")[1]?.trim() ?? bike.fuel, l: "Efficiency" }, { icon: Cog, v: bike.transmission.split(" ")[0], l: "Transmission" }].map((s) => (
                  <div key={s.l} className="py-3.5 px-2"><s.icon size={16} className="mx-auto text-brand" /><p className="mt-1 text-sm font-bold text-white leading-tight">{s.v}</p><p className="text-[9px] tracking-[0.22em] uppercase text-white">{s.l}</p></div>
                ))}
              </div>
            </div>

            {/* dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {heroBikes.map((b, i) => (
                <button key={b.id} onClick={() => setIdx(i)} aria-label={b.name} className="group relative h-6 grid place-items-center">
                  <motion.span animate={{ width: i === idx ? 38 : 10 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className={`h-2 rounded-full ${i === idx ? "bg-brand" : "bg-white/25 group-hover:bg-white/60"}`} />
                </button>
              ))}
            </div>
            {/* progress */}
            <div className="mx-auto mt-1 h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div key={idx} initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 4.5, ease: "linear" }} className="h-full bg-brand" />
            </div>
          </motion.div>
        </div>

        {/* Finder */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 rounded-3xl border border-white/10 bg-coal/90 backdrop-blur p-5 sm:p-6 shadow-2xl shadow-black/50">
          <div className="absolute -top-px left-8 right-8 h-[3px] rounded-full bg-gradient-to-r from-transparent via-brand to-transparent" />
          <div className="flex flex-col lg:flex-row lg:items-end gap-5">
            <div className="shrink-0">
              <p className="font-display text-2xl font-bold uppercase text-white leading-none">Hanapin na ang motor</p>
              <p className="text-sm text-white mt-1">na swak sa gusto mo — in seconds.</p>
            </div>
            <label className="flex-1">
              <span className="text-[10px] font-bold tracking-[0.28em] uppercase text-white">Type</span>
              <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1.5 w-full appearance-none rounded-xl border border-white/12 bg-smoke px-4 py-3.5 font-semibold text-white outline-none focus:border-brand cursor-pointer">
                {TYPES.slice(1).map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="flex-1">
              <span className="text-[10px] font-bold tracking-[0.28em] uppercase text-white">Brand</span>
              <select value={brand} onChange={(e) => setBrand(e.target.value)} className="mt-1.5 w-full appearance-none rounded-xl border border-white/12 bg-smoke px-4 py-3.5 font-semibold text-white outline-none focus:border-brand cursor-pointer">
                {BRANDS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>
            <button onClick={findMine} className="group flex items-center justify-center gap-2 rounded-xl bg-brand px-8 py-3.5 font-display text-lg font-bold uppercase text-ink shadow-lg shadow-brand/40 hover:bg-royal hover:text-white active:scale-95 transition">
              Search <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Brand marquee */}
      <div className="relative border-y border-white/10 bg-royal-dark/80 py-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-14 pr-14 hover:[animation-play-state:paused]">
          {[...BRANDS.slice(1), ...BRANDS.slice(1), ...BRANDS.slice(1), ...BRANDS.slice(1)].map((b, i) => (
            <button key={i} onClick={() => { setFilter({ brand: b }); scrollToShop(); }} className="font-display text-3xl font-bold uppercase tracking-wide text-white hover:text-brand transition whitespace-nowrap">{b}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
