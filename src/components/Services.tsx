"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ClipboardCheck, Wrench, ArrowRight, CheckCircle2 } from "lucide-react";
import { fadeUp, stagger } from "./Reveal";
import { useStore } from "@/store/StoreContext";

const SERVICES = [
  {
    id: "insurance", icon: ShieldCheck, label: "Insurance", title: "Motor Protect insurance", price: "from ₱1,850/yr",
    desc: "Comprehensive coverage for accidental damage, theft and third-party liability. Add it to your loan or avail standalone at any branch.",
    points: ["Own damage + theft cover", "Acts of nature included", "Fast claims assistance", "Renewal reminders via SMS"],
  },
  {
    id: "ltrs", icon: ClipboardCheck, label: "LTRS", title: "LTO registration, handled", price: "from ₱2,400",
    desc: "Let our team process your initial registration, renewal and plate release — no pila, no hassle, tracked step by step.",
    points: ["Initial registration for brand-new units", "Annual renewal & emissions coordination", "Plate & OR/CR release updates", "Door-to-door document delivery"],
  },
  {
    id: "maintenance", icon: Wrench, label: "Maintenance & Repair", title: "Casa maintenance & repair", price: "PMS from ₱890",
    desc: "Factory-trained, certified mechanics using all-original parts — from PMS and oil changes to CVT cleaning and major repairs.",
    points: ["Periodic maintenance service (PMS)", "CVT cleaning & belt inspection", "Genuine parts, warranty-backed", "Online service appointment booking"],
  },
];

export default function Services() {
  const { showToast } = useStore();
  const [active, setActive] = useState(SERVICES[2]);
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-royal via-royal to-royal-dark py-24">
      <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand/15 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="text-center max-w-2xl mx-auto">
          <motion.p variants={fadeUp} className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase text-brand"><span className="h-[2px] w-10 bg-brand inline-block" /> Services <span className="h-[2px] w-10 bg-brand inline-block" /></motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="mt-4 font-display uppercase leading-[0.95] text-5xl sm:text-6xl lg:text-7xl font-bold text-white">Alaga ka <span className="text-brand italic">dito</span></motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-5 text-white">Beyond the sale — insurance, registration and casa-quality maintenance for the life of your motorcycle.</motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-12 flex flex-wrap justify-center gap-3">
          {SERVICES.map((s) => (
            <button key={s.id} onClick={() => setActive(s)} className={`relative flex items-center gap-2.5 rounded-full px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide transition ${active.id === s.id ? "text-ink" : "text-white ring-1 ring-white/15 hover:text-white hover:ring-brand/60"}`}>
              {active.id === s.id && <motion.span layoutId="svc-pill" className="absolute inset-0 rounded-full bg-brand shadow-lg shadow-brand/45" transition={{ type: "spring", stiffness: 320, damping: 28 }} />}
              <s.icon size={19} className="relative z-10" /><span className="relative z-10">{s.label}</span>
            </button>
          ))}
        </motion.div>

        <div className="mt-10 mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div key={active.id} initial={{ opacity: 0, y: 24, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.99 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-coal p-8 sm:p-10 shadow-2xl">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/20 blur-[80px]" />
              <div className="relative grid gap-8 sm:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="font-display text-2xl font-bold text-brand">{active.price}</p>
                  <h3 className="mt-1 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95] text-white">{active.title}</h3>
                  <p className="mt-4 leading-relaxed text-white">{active.desc}</p>
                  <button onClick={() => showToast(`Request received — our ${active.label} team will contact you shortly`)} className="group mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-bold text-ink shadow-lg shadow-brand/40 hover:bg-royal hover:text-white active:scale-95 transition">
                    Book this service <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                <ul className="space-y-3 self-center">
                  {active.points.map((p, i) => (
                    <motion.li key={p} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.08 }} className="flex items-start gap-3 rounded-2xl bg-white/[0.04] p-3.5 ring-1 ring-white/[0.06] text-white">
                      <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-brand" /> <span className="text-[15px] font-medium">{p}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
