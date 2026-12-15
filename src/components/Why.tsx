"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Users, Zap, Headset } from "lucide-react";
import { SectionHead, fadeUp, stagger } from "./Reveal";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

const STATS = [
  { value: 800, suffix: "+", label: "Dealer Branches", sub: "#1 dealer in the Philippines" },
  { value: 600, suffix: "+", label: "Service Shops", sub: "Casa-certified nationwide" },
  { value: 800, suffix: "+", label: "Riding School Locations", sub: "Learn to ride, Ka-Moto" },
  { value: 45, suffix: "", label: "Years of Service", sub: "Trust since 1981" },
];

const WHY = [
  { icon: Users, title: "Highly-Trained Staff", desc: "All branch staff is well-trained, supplier trained and certified — and most of all, accommodating. Alaga ka dito, promise." },
  { icon: Zap, title: "Fast & Effective Service", desc: "Flexible loan requirements with same-day approval, plus well-trained and friendly customer service in every branch." },
  { icon: Headset, title: "Support 24/7", desc: "Online service appointments, inquiries and loan applications from the comfort of your home — anytime, anywhere." },
];

export default function Why() {
  return (
    <section id="why" className="relative scroll-mt-24 overflow-hidden bg-[#f4f4f5] py-24 text-zinc-900">
      <div className="absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20 items-start">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <SectionHead dark kicker="Why Motortrade?" title="Philippines' best" accent="motorcycle dealer" sub="From competitive pricing and easy, flexible loans to an exclusive riding program and all-original parts & accessories — everything is here to serve you, Ka-Moto." />
            <motion.div variants={fadeUp} custom={3} className="mt-10 grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <motion.div key={s.label} variants={fadeUp} custom={i} whileHover={{ scale: 1.04, rotate: i % 2 ? 0.8 : -0.8 }} className="rounded-3xl bg-ink p-6 text-white shadow-lg relative overflow-hidden group">
                  <span className="absolute -right-3 -top-5 font-display text-7xl font-bold text-white/[0.06] select-none">{s.value}</span>
                  <p className="font-display text-5xl font-bold text-brand"><Counter to={s.value} suffix={s.suffix} /></p>
                  <p className="mt-1 font-bold">{s.label}</p>
                  <p className="text-sm text-white">{s.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="space-y-5 lg:pt-24">
            {WHY.map((w, i) => (
              <motion.div key={w.title} variants={fadeUp} custom={i} whileHover={{ x: 10 }}
                className="group flex gap-5 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-[0_18px_40px_-14px_rgba(28,36,170,0.35)]">
                <div className="relative shrink-0">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand text-ink shadow-lg shadow-brand/35 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><w.icon size={28} /></span>
                  <span className="absolute inset-0 rounded-2xl bg-brand/30 -z-0 scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500" />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-bold uppercase leading-none group-hover:text-royal transition-colors">{w.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-zinc-600">{w.desc}</p>
                </div>
                <span className="ml-auto font-display text-5xl font-bold text-zinc-200 group-hover:text-royal/25 transition-colors select-none">0{i + 1}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
