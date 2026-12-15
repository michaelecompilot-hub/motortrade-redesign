"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Wrench, Tag, BadgePercent } from "lucide-react";
import { fadeUp, stagger } from "./Reveal";

const PROMOS = [
  {
    icon: Tag, kicker: "Blue Tag Promo", title: "Blue Tag mo na 'to!", desc: "Special promo pricing and flexible downpayment on select units. Look for the tag, ride home sooner.",
    cta: "View Blue Tag deals", href: "#shop", grad: "from-brand to-brand-dark", darkText: true,
  },
  {
    icon: Wrench, kicker: "Casa Service Package", title: "Alaga, casa-certified", desc: "Factory-trained mechanics, genuine parts and CVT cleaning packages — sa 600+ service shops nationwide.",
    cta: "Book a service", href: "#services", grad: "from-royal to-royal-dark", darkText: false,
  },
  {
    icon: ShieldCheck, kicker: "Motor Protect", title: "Ride protected, always", desc: "Comprehensive insurance coverage for your motorcycle — peace of mind on every biyahe, from day one.",
    cta: "Get insured", href: "#services", grad: "from-[#0d1466] to-[#080c40]", darkText: false,
  },
];

export default function Promos() {
  return (
    <section id="promos" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-royal via-royal to-royal-dark py-24">
      <div className="absolute inset-0 bg-speed opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.p variants={fadeUp} className="flex items-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase text-brand"><span className="h-[2px] w-10 bg-brand inline-block" /> Promos &amp; Packages</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="mt-4 font-display uppercase leading-[0.95] text-5xl sm:text-6xl lg:text-7xl font-bold text-white">Deals na <span className="text-brand italic">pang-Ka-Moto</span></motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2} className="max-w-sm text-white flex items-center gap-2"><BadgePercent className="text-brand shrink-0" size={20} /> Planning to buy? Inquire now — or apply for a loan with easy, flexible requirements.</motion.p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROMOS.map((p, i) => (
            <motion.a key={p.title} href={p.href} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -8, rotate: i === 1 ? 0 : i === 0 ? -0.6 : 0.6 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={`group relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br ${p.grad} p-7 min-h-[280px] flex flex-col ring-1 ring-white/10 ${p.darkText ? "text-ink" : "text-white"}`}>
              <div className={`absolute -right-10 -bottom-14 font-display text-[10rem] font-bold leading-none select-none transition-transform duration-700 group-hover:scale-125 group-hover:-rotate-6 ${p.darkText ? "text-black/[0.08]" : "text-white/[0.08]"}`}>{p.kicker[0]}</div>
              <div className="absolute inset-0 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:animate-shine pointer-events-none" style={{ width: "45%" }} />
              <p.icon size={34} className={`transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6 ${p.darkText ? "text-royal" : "text-brand"}`} />
              <p className={`mt-5 text-[11px] font-bold tracking-[0.3em] uppercase ${p.darkText ? "text-ink/60" : "text-white"}`}>{p.kicker}</p>
              <h3 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95]">{p.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed max-w-[90%] ${p.darkText ? "text-ink/70" : "text-white"}`}>{p.desc}</p>
              <span className="mt-auto pt-7 inline-flex items-center gap-2 font-bold">
                <span className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45 ${p.darkText ? "bg-ink text-brand group-hover:bg-royal group-hover:text-white" : "bg-brand text-ink group-hover:bg-white"}`}><ArrowUpRight size={18} /></span>
                {p.cta}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
