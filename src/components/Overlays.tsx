"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingCart, CheckCircle2, Gauge, Fuel, Cog, Star, Send, ShieldCheck, Heart } from "lucide-react";
import { peso } from "@/data/bikes";
import { useStore } from "@/store/StoreContext";

export function Toast() {
  const { toast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 24, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }} transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="flex items-center gap-2.5 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-white shadow-2xl ring-1 ring-white/15 max-w-full">
            <CheckCircle2 size={18} className="shrink-0 text-brand" /> <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, removeFromCart, clearCart, showToast } = useStore();
  const [done, setDone] = useState<null | string>(null);
  const totals = useMemo(() => ({
    srp: cart.reduce((s, i) => s + i.bike.price * i.qty, 0),
    down: cart.reduce((s, i) => s + i.bike.downpayment * i.qty, 0),
    monthly: cart.reduce((s, i) => s + i.bike.monthly * i.qty, 0),
  }), [cart]);

  const checkout = () => {
    const ref = "MT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setDone(ref); clearCart();
  };
  const close = () => { setCartOpen(false); setTimeout(() => setDone(null), 300); };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[70] bg-royal-dark/80 backdrop-blur-sm" />
          <motion.aside initial={{ x: "105%" }} animate={{ x: 0 }} exit={{ x: "105%" }} transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-white text-zinc-900 shadow-2xl">
            <div className="flex items-center justify-between bg-ink px-6 py-5 text-white">
              <h3 className="flex items-center gap-2.5 font-display text-2xl font-bold uppercase"><ShoppingCart size={21} className="text-brand" /> Your Reservation</h3>
              <button onClick={close} aria-label="Close cart" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-brand hover:text-ink active:scale-90 transition"><X size={19} /></button>
            </div>

            {done ? (
              <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="grid h-20 w-20 place-items-center rounded-full bg-brand text-ink shadow-xl shadow-brand/40"><CheckCircle2 size={38} /></motion.span>
                <h4 className="mt-6 font-display text-4xl font-bold uppercase">Salamat, Ka-Moto!</h4>
                <p className="mt-2 text-zinc-500">Your reservation is confirmed. Show this reference at your chosen branch:</p>
                <p className="mt-4 rounded-full bg-brand/25 px-6 py-2.5 font-display text-2xl font-bold tracking-wider text-royal">{done}</p>
                <button onClick={() => { close(); document.getElementById("stores")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-7 rounded-full bg-ink px-7 py-3 font-bold text-white hover:bg-brand hover:text-ink active:scale-95 transition">Find my branch</button>
              </motion.div>
            ) : cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-zinc-100 text-zinc-400"><ShoppingCart size={34} /></span>
                <h4 className="mt-6 font-display text-3xl font-bold uppercase">Nothing reserved yet</h4>
                <p className="mt-2 text-zinc-500">Browse the catalogue and tap “Add to Reserve” on your swak na motor.</p>
                <button onClick={() => { close(); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-6 rounded-full bg-brand px-7 py-3 font-bold text-ink hover:bg-royal hover:text-white active:scale-95 transition">Shop motorcycles</button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li key={item.bike.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }} className="flex gap-4 rounded-2xl bg-zinc-50 p-3.5 ring-1 ring-black/[0.06]">
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl"><Image src={item.bike.image} alt={item.bike.name} fill sizes="96px" className="object-cover" /></div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-lg font-bold uppercase leading-tight">{item.bike.name}</p>
                          <p className="text-[13px] text-zinc-500">{peso(item.bike.price)} SRP · {peso(item.bike.monthly)}/mo</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button onClick={() => setQty(item.bike.id, item.qty - 1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center rounded-full bg-white ring-1 ring-zinc-200 hover:ring-royal hover:text-royal active:scale-90 transition"><Minus size={14} /></button>
                            <span className="w-6 text-center font-bold">{item.qty}</span>
                            <button onClick={() => setQty(item.bike.id, item.qty + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center rounded-full bg-white ring-1 ring-zinc-200 hover:ring-royal hover:text-royal active:scale-90 transition"><Plus size={14} /></button>
                            <button onClick={() => { removeFromCart(item.bike.id); showToast("Removed from reservation"); }} aria-label="Remove item" className="ml-auto grid h-8 w-8 place-items-center rounded-full text-zinc-400 hover:bg-brand hover:text-ink active:scale-90 transition"><Trash2 size={15} /></button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-zinc-200 px-6 py-5 space-y-2 bg-white">
                  <p className="flex justify-between text-sm text-zinc-600"><span>Total SRP</span><b className="text-zinc-900">{peso(totals.srp)}</b></p>
                  <p className="flex justify-between text-sm text-zinc-600"><span>Downpayment due at branch</span><b className="text-royal">{peso(totals.down)}</b></p>
                  <p className="flex justify-between text-sm text-zinc-600"><span>Estimated monthly</span><b className="text-zinc-900">{peso(totals.monthly)}/mo</b></p>
                  <button onClick={checkout} className="group mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 font-display text-lg font-bold uppercase tracking-wide text-ink shadow-lg shadow-brand/35 hover:bg-royal hover:text-white active:scale-[0.98] transition"><Send size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" /> Confirm Reservation</button>
                  <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-zinc-400"><ShieldCheck size={13} className="text-royal" /> No payment online — settle at your Motortrade branch.</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function QuickView() {
  const { selected, setSelected, addToCart, setCartOpen, favorites, toggleFav } = useStore();
  const [term, setTerm] = useState(36);
  const bike = selected;
  const monthly = useMemo(() => {
    if (!bike) return 0;
    const principal = bike.price - bike.downpayment;
    const r = 0.14 / 12;
    return Math.round((principal * r) / (1 - Math.pow(1 + r, -term)));
  }, [bike, term]);

  return (
    <AnimatePresence>
      {bike && (
        <div className="fixed inset-0 z-[85] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="absolute inset-0 bg-royal-dark/85 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, y: 50, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.98 }} transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-white text-zinc-900 shadow-2xl">
            <button onClick={() => setSelected(null)} aria-label="Close details" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-royal-dark/70 text-white backdrop-blur hover:bg-brand hover:text-ink active:scale-90 transition"><X size={20} /></button>
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[520px]">
                <Image src={bike.image} alt={bike.name} fill sizes="(max-width:768px) 100vw, 500px" className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/75 via-transparent to-transparent" />
                {bike.tag && <span className="clip-tag absolute left-0 top-5 bg-brand px-4 py-1.5 font-display text-sm font-bold uppercase text-ink">{bike.tag}</span>}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-royal-dark/70 px-3 py-1.5 text-sm font-bold text-white backdrop-blur"><Star size={14} className="fill-amber-400 text-amber-400" /> {bike.rating} <span className="font-medium text-white">· {bike.reviews} reviews</span></div>
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-royal">{bike.brand} · {bike.type}</p>
                <h3 className="mt-1.5 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95]">{bike.name}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{bike.desc}</p>

                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  {[{ icon: Gauge, v: bike.cc, l: "Engine" }, { icon: Fuel, v: bike.fuel, l: "Fuel & Range" }, { icon: Cog, v: bike.transmission, l: "Transmission" }].map((s) => (
                    <div key={s.l} className="rounded-2xl bg-zinc-100 p-3"><s.icon size={16} className="mx-auto text-royal" /><p className="mt-1 text-[13px] font-bold leading-tight">{s.v}</p><p className="text-[9px] tracking-[0.16em] uppercase text-zinc-500">{s.l}</p></div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2">
                  {bike.features.map((f, i) => (
                    <motion.li key={f} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.07 }} className="flex items-center gap-2.5 text-[15px] font-medium text-zinc-700"><CheckCircle2 size={16} className="shrink-0 text-royal" /> {f}</motion.li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl bg-ink p-5 text-white">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div><p className="text-[10px] font-bold tracking-[0.22em] uppercase text-white">SRP · Down {peso(bike.downpayment)}</p><p className="font-display text-4xl font-bold leading-none">{peso(bike.price)}</p></div>
                    <div className="text-right"><p className="text-[10px] font-bold tracking-[0.22em] uppercase text-brand-light">{term}-month estimate</p><p className="font-display text-3xl font-bold leading-none text-brand-light">{peso(monthly)}<span className="text-base text-white">/mo</span></p></div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    {[24, 36, 48].map((m) => <button key={m} onClick={() => setTerm(m)} className={`flex-1 rounded-full py-2 text-sm font-bold transition active:scale-95 ${term === m ? "bg-brand text-ink" : "bg-white/10 text-white hover:bg-white/20"}`}>{m} mos</button>)}
                  </div>
                </div>

                <div className="mt-6 flex gap-2.5">
                  <button onClick={() => { addToCart(bike); setSelected(null); setCartOpen(true); }} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-bold text-ink shadow-lg shadow-brand/35 hover:bg-royal hover:text-white active:scale-95 transition"><ShoppingCart size={17} /> Reserve this bike</button>
                  <button onClick={() => toggleFav(bike.id)} aria-label="Toggle favorite" className={`grid h-[52px] w-[52px] place-items-center rounded-full border-2 transition active:scale-90 ${favorites.includes(bike.id) ? "border-brand bg-brand text-ink" : "border-zinc-200 hover:border-royal hover:text-royal"}`}><Heart size={20} className={favorites.includes(bike.id) ? "fill-ink" : ""} /></button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
