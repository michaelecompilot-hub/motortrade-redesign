"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Search, Plus, Star, Quote, Navigation } from "lucide-react";
import { STORES, FAQS } from "@/data/bikes";
import { SectionHead, Reveal, fadeUp, stagger } from "./Reveal";
import { useStore } from "@/store/StoreContext";

const TESTIMONIALS = [
  { name: "Jayson R.", loc: "Quezon City", bike: "Honda Click 160", text: "Na-approve loan ko same day! Downpayment-friendly at inalagaan talaga ako ng staff from inquiry hanggang release." },
  { name: "Maria Clara S.", loc: "Cebu City", bike: "Yamaha Mio Fazzio", text: "Casa service after 6 months was smooth — genuine parts, transparent pricing. Dito na ako nagpapa-maintenance palagi." },
  { name: "Roberto D.", loc: "Dasmariñas, Cavite", bike: "Kawasaki Barako 175", text: "Pang-negosyo namin ang Barako. Matibay, tipid, at mabilis ang registration — sila na bahala sa LTRS." },
];

export default function StoresFaq() {
  const { showToast } = useStore();
  const [q, setQ] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const stores = useMemo(() => STORES.filter((s) => `${s.name} ${s.city}`.toLowerCase().includes(q.toLowerCase())), [q]);

  return (
    <>
      {/* Stores */}
      <section id="stores" className="relative scroll-mt-24 bg-[#f4f4f5] py-24 text-zinc-900 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead dark kicker="Find Us" title="800+ branches," accent="malapit sa'yo" sub="From Luzon to Mindanao — sales, genuine parts and casa service wherever you ride." />
            <motion.div variants={fadeUp} custom={2} className="relative w-full max-w-xs">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-royal" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search city or branch…" aria-label="Search branch by city" className="w-full rounded-full border border-zinc-300 bg-white py-3 pl-11 pr-4 text-sm font-medium text-zinc-900 placeholder:text-zinc-600 shadow-sm outline-none focus:border-royal focus:ring-2 focus:ring-royal/25 transition" />
            </motion.div>
          </motion.div>

          <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {stores.map((s, i) => (
                <motion.div key={s.name} layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-14px_rgba(28,36,170,0.35)]">
                  <span className="absolute left-0 top-0 h-full w-1.5 bg-brand origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal/10 text-royal group-hover:bg-brand group-hover:text-ink transition-all duration-300 group-hover:rotate-[-8deg]"><MapPin size={22} /></span>
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-500">{s.dist} away</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight group-hover:text-royal transition-colors">{s.name}</h3>
                  <p className="text-sm font-medium text-zinc-500">{s.city} · {s.branch}</p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-zinc-600"><Phone size={14} className="text-royal" /> {s.phone}</p>
                  <button onClick={() => showToast(`Directions to ${s.name} opening in your maps app`)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:gap-2.5 transition-all"><Navigation size={14} /> Get directions</button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {stores.length === 0 && <p className="mt-8 text-center font-semibold text-zinc-500">No branch matches “{q}” — try another city.</p>}
        </div>
      </section>

      {/* Testimonials + FAQ */}
      <section id="faq" className="relative scroll-mt-24 bg-gradient-to-br from-royal via-royal to-royal-dark py-24 overflow-hidden">
        <p className="pointer-events-none absolute right-2 top-6 font-display text-[9rem] font-bold uppercase leading-none text-white/[0.04] select-none hidden lg:block">Usap</p>
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid gap-16 lg:grid-cols-2">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <SectionHead kicker="Ka-Moto Stories" title="Loved by" accent="riders nationwide" />
            <div className="mt-10 space-y-5">
              {TESTIMONIALS.map((t, i) => (
                <motion.figure key={t.name} variants={fadeUp} custom={i} whileHover={{ x: 6, rotate: i % 2 ? 0.4 : -0.4 }} className="relative rounded-3xl border border-white/10 bg-coal p-7">
                  <Quote size={26} className="text-brand" />
                  <div className="mt-2 flex gap-1">{Array.from({ length: 5 }).map((_, s) => <Star key={s} size={15} className="fill-amber-400 text-amber-400" />)}</div>
                  <blockquote className="mt-3 leading-relaxed text-white">“{t.text}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-display text-lg font-bold text-ink">{t.name[0]}</span>
                    <span><b className="block text-white leading-tight">{t.name}</b><span className="text-sm text-white">{t.loc} · {t.bike}</span></span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <SectionHead kicker="FAQ" title="Frequently" accent="asked questions" />
            <div className="mt-10 space-y-3">
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <motion.div key={f.q} variants={fadeUp} custom={i} className={`overflow-hidden rounded-2xl border transition-colors ${open ? "border-brand/50 bg-brand/[0.07]" : "border-white/10 bg-coal hover:border-white/25"}`}>
                    <button onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                      <span className="font-bold text-white">{f.q}</span>
                      <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${open ? "bg-brand text-ink" : "bg-white/10 text-white"}`}><Plus size={16} /></motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                          <p className="px-6 pb-6 leading-relaxed text-white">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
            <Reveal delay={2} className="mt-6">
              <p className="text-white">Still curious? <a className="font-bold text-brand hover:text-brand-light" href="https://forms.motortrade.com.ph/customercare" target="_blank" rel="noreferrer">Send us a Customer Care form →</a></p>
            </Reveal>
          </motion.div>
        </div>
      </section>
    </>
  );
}
