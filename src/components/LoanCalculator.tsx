"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight, Wallet, CalendarClock, Percent } from "lucide-react";
import { BIKES, peso } from "@/data/bikes";
import { Reveal, fadeUp } from "./Reveal";
import { useStore } from "@/store/StoreContext";

export default function LoanCalculator() {
  const { showToast } = useStore();
  const [bikeId, setBikeId] = useState(BIKES[0].id);
  const [downPct, setDownPct] = useState(15);
  const [months, setMonths] = useState(36);
  const [rate, setRate] = useState(14);
  const bike = BIKES.find((b) => b.id === bikeId) ?? BIKES[0];

  const calc = useMemo(() => {
    const down = Math.round((bike.price * downPct) / 100);
    const principal = bike.price - down;
    const r = rate / 100 / 12;
    const monthly = r > 0 ? Math.round((principal * r) / (1 - Math.pow(1 + r, -months))) : Math.round(principal / months);
    return { down, principal, monthly, totalInterest: monthly * months - principal };
  }, [bike, downPct, months, rate]);

  const slider = (label: string, value: string, min: number, max: number, step: number, v: number, set: (n: number) => void, suffix: string) => (
    <label className="block">
      <span className="flex items-center justify-between"><span className="text-[11px] font-bold tracking-[0.22em] uppercase text-white">{label}</span><span className="font-display text-xl font-bold text-white">{value}{suffix}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="mt-2.5 w-full cursor-pointer" style={{ "--fill": `${((v - min) / (max - min)) * 100}%` } as React.CSSProperties} aria-label={label} />
    </label>
  );

  return (
    <section id="calculator" className="relative scroll-mt-24 overflow-hidden bg-brand py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,.22),transparent_55%)]" />
      <p className="pointer-events-none absolute -bottom-8 left-4 font-display text-[10rem] font-bold uppercase leading-none text-black/[0.07] select-none hidden lg:block">Loan</p>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid gap-12 lg:grid-cols-2 items-center">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase text-royal"><span className="h-[2px] w-10 bg-royal inline-block" /> Motorcycle Loan Calculator</p>
          <h2 className="mt-4 font-display uppercase leading-[0.95] text-5xl sm:text-6xl lg:text-7xl font-bold text-ink">Fit for your <span className="italic text-royal">finances</span></h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">Purchase the motorcycle built for you. Adjust your downpayment and term, check your estimated monthly — then apply in minutes with easy, flexible requirements.</p>
          <div className="mt-8 space-y-3 text-ink font-semibold">
            {["Same-day approval for qualified applicants", "Low downpayment options as low as ₱2,200", "Partner banks & finance: Bank of Makati, Fundline, Northpoint"].map((t, i) => (
              <motion.p key={t} variants={fadeUp} custom={i} className="flex items-center gap-2.5"><Calculator size={17} className="shrink-0" /> {t}</motion.p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="rounded-[2rem] bg-ink p-7 sm:p-9 shadow-[0_35px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/30">
            <label className="block">
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-white">Choose your motorcycle</span>
              <select value={bikeId} onChange={(e) => setBikeId(e.target.value)} className="mt-2 w-full cursor-pointer appearance-none rounded-xl border border-white/12 bg-smoke px-4 py-3.5 font-semibold text-white outline-none focus:border-brand">
                {BIKES.map((b) => <option key={b.id} value={b.id}>{b.brand} {b.name} — {peso(b.price)}</option>)}
              </select>
            </label>

            <div className="mt-7 space-y-6">
              {slider("Downpayment", `${downPct}`, 5, 50, 1, downPct, setDownPct, "%")}
              {slider("Loan term", `${months}`, 12, 48, 6, months, setMonths, " mos")}
              {slider("Interest rate (p.a.)", `${rate}`, 8, 24, 0.5, rate, setRate, "%")}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: Wallet, label: "Downpayment", val: peso(calc.down) },
                { icon: CalendarClock, label: "Financed", val: peso(calc.principal) },
                { icon: Percent, label: "Total Interest", val: peso(calc.totalInterest) },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/[0.05] p-3.5 ring-1 ring-white/[0.07]">
                  <s.icon size={16} className="mx-auto text-brand" />
                  <p className="mt-1.5 font-display text-[17px] sm:text-xl font-bold leading-tight text-white">{s.val}</p>
                  <p className="text-[9px] tracking-[0.16em] uppercase text-white">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-brand/12 ring-1 ring-brand/30 p-5">
              <div>
                <p className="text-[10px] font-bold tracking-[0.24em] uppercase text-brand-light">Estimated monthly</p>
                <motion.p key={calc.monthly} initial={{ scale: 1.06, color: "#ffdd00" }} animate={{ scale: 1, color: "#ffffff" }} transition={{ duration: 0.3 }} className="font-display text-5xl font-bold leading-none">{peso(calc.monthly)}<span className="text-lg text-white font-sans font-medium"> /mo</span></motion.p>
              </div>
              <button onClick={() => showToast(`Loan application started for ${bike.name} — ${peso(calc.monthly)}/mo over ${months} months. We'll call you!`)} className="group flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-bold text-ink shadow-lg shadow-brand/40 hover:bg-royal hover:text-white active:scale-95 transition">
                Apply for a Loan <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-white">Estimate only. Final terms subject to partner bank / finance approval.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
