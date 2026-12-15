"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Menu, X, Phone, MapPin, ChevronDown, Search } from "lucide-react";
import { useStore, scrollToShop } from "@/store/StoreContext";
import { BRANDS } from "@/data/bikes";

const NAV = [
  { label: "Motorcycles", href: "#featured", hasMenu: true },
  { label: "Pre-Owned", href: "#shop" },
  { label: "Promos", href: "#promos" },
  { label: "Services", href: "#services" },
  { label: "Calculator", href: "#calculator" },
  { label: "Find Us", href: "#stores" },
];

export default function Header() {
  const { cartCount, setCartOpen, favorites, setFilter, showToast } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [brandMenu, setBrandMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const pickBrand = (b: string) => { setFilter({ brand: b }); setBrandMenu(false); setOpen(false); scrollToShop(); };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={{ scaleX: prog }} className="h-[3px] origin-left bg-brand" />
      {/* top strip */}
      <div className={`hidden md:flex items-center justify-between px-6 lg:px-10 h-9 text-[11px] tracking-wide text-white bg-royal-dark/90 backdrop-blur transition-all ${scrolled ? "md:-mt-9 opacity-0" : ""}`}>
        <p className="flex items-center gap-2"><MapPin size={12} className="text-brand" /> 800+ branches nationwide · Motorsiklo Sigurado, Alaga Ka Dito!</p>
        <div className="flex items-center gap-6">
          <a href="tel:85376900" className="hover:text-white flex items-center gap-1.5"><Phone size={12} /> Customer Care · (02) 8537-6900</a>
          <Link href="#calculator" className="text-brand font-semibold hover:text-white">Apply for a Loan →</Link>
        </div>
      </div>

      <div className={`transition-all duration-500 ${scrolled ? "bg-royal/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(10,14,80,.5)] border-b border-white/10" : "bg-gradient-to-b from-royal-dark/70 to-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8 h-[72px]">
          {/* Logo — official Motortrade logo from motortrade.com.ph */}
          <Link href="#home" aria-label="Motortrade home" className="group relative block h-10 w-[168px] shrink-0 sm:w-[205px] transition-transform duration-300 group-hover:scale-[1.03]">
            <Image src="/motortrade-logo.webp" alt="Motortrade" fill sizes="(max-width:640px) 168px, 205px" className="object-contain object-left" priority />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) =>
              n.hasMenu ? (
                <div key={n.label} className="relative" onMouseEnter={() => setBrandMenu(true)} onMouseLeave={() => setBrandMenu(false)}>
                  <button className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-white hover:text-white hover:bg-white/10 transition">
                    {n.label} <ChevronDown size={14} className={`transition-transform ${brandMenu ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {brandMenu && (
                      <motion.div initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-white/10 bg-coal p-2 shadow-2xl shadow-black/60">
                        <p className="px-3 py-2 text-[10px] font-bold tracking-[0.25em] text-white uppercase">Shop by brand</p>
                        {BRANDS.slice(1).map((b) => (
                          <button key={b} onClick={() => pickBrand(b)} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-white hover:bg-brand hover:text-ink transition group/item">
                            {b} <span className="opacity-0 group-hover/item:opacity-100 transition">→</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={n.label} href={n.href} className="relative rounded-full px-4 py-2 text-sm font-semibold text-white hover:text-white hover:bg-white/10 transition">{n.label}</Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => { document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); document.getElementById("shop-search")?.focus({ preventScroll: true }); }} aria-label="Search bikes" className="hidden sm:grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:border-brand hover:text-brand transition"><Search size={18} /></button>
            <button onClick={() => showToast(favorites.length ? `You have ${favorites.length} favorite${favorites.length > 1 ? "s" : ""} — find them highlighted in the shop` : "Tap the heart on any bike to save it here")} aria-label="Favorites" className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:border-brand hover:text-brand transition">
              <Heart size={18} className={favorites.length ? "fill-brand text-brand" : ""} />
              {favorites.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-ink">{favorites.length}</span>}
            </button>
            <button onClick={() => setCartOpen(true)} aria-label="Open reservation cart" className="relative flex h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-bold text-ink shadow-lg shadow-brand/40 hover:bg-royal hover:text-white active:scale-95 transition">
              <ShoppingCart size={18} /> <span className="hidden sm:inline">Reserve</span>
              <AnimatePresence>{cartCount > 0 && <motion.span key={cartCount} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="grid h-5 min-w-5 place-items-center rounded-full bg-royal px-1 text-[11px] font-bold text-white">{cartCount}</motion.span>}</AnimatePresence>
            </button>
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-white/15">{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden bg-ink/97 backdrop-blur-xl border-b border-white/10">
            <div className="px-5 py-4 space-y-1">
              {NAV.map((n, i) => (
                <motion.div key={n.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-display text-2xl font-semibold uppercase text-zinc-100 hover:bg-brand/15 hover:text-brand transition">{n.label}</Link>
                </motion.div>
              ))}
              <p className="px-4 pt-3 pb-1 text-[10px] tracking-[0.3em] uppercase text-white">Brands</p>
              <div className="flex flex-wrap gap-2 px-4 pb-4">
                {BRANDS.slice(1).map((b) => <button key={b} onClick={() => pickBrand(b)} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold hover:bg-brand hover:border-brand hover:text-ink transition">{b}</button>)}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
