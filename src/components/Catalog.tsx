"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Star, Search, SlidersHorizontal, Eye, X } from "lucide-react";
import { BIKES, BRANDS, TYPES, peso, type Bike } from "@/data/bikes";
import { useStore } from "@/store/StoreContext";
import { SectionHead, stagger } from "./Reveal";

type Sort = "featured" | "price-asc" | "price-desc" | "monthly" | "rating";

function BikeCard({ bike, i }: { bike: Bike; i: number }) {
  const { addToCart, favorites, toggleFav, setSelected } = useStore();
  const fav = favorites.includes(bike.id);
  return (
    <motion.article layout initial={{ opacity: 0, y: 28, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }} transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_-12px_rgba(28,36,170,0.35)]">
      <div className="relative aspect-[16/10] overflow-hidden cursor-pointer" onClick={() => setSelected(bike)}>
        <Image src={bike.image} alt={bike.name} fill sizes="(max-width:768px) 90vw, (max-width:1200px) 45vw, 400px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute inset-0 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:animate-shine pointer-events-none" style={{ width: "45%" }} />
        {bike.tag && <span className="clip-tag absolute left-0 top-4 bg-brand px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-ink shadow-lg">{bike.tag}</span>}
        <button onClick={(e) => { e.stopPropagation(); toggleFav(bike.id); }} aria-label="Save to favorites" className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full backdrop-blur transition active:scale-90 ${fav ? "bg-brand text-ink animate-pulse-ring" : "bg-royal-dark/65 text-white hover:bg-brand hover:text-ink"}`}>
          <Heart size={17} className={fav ? "fill-ink" : ""} />
        </button>
        <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-3 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"><Eye size={14} /> Quick view</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase">
          <span className="text-royal">{bike.brand}</span>
          <span className="flex items-center gap-1 text-zinc-500 normal-case tracking-normal"><Star size={13} className="fill-amber-400 text-amber-400" /><b className="text-zinc-800">{bike.rating}</b> ({bike.reviews})</span>
        </div>
        <h3 onClick={() => setSelected(bike)} className="mt-1.5 cursor-pointer font-display text-[26px] font-bold uppercase leading-[1.02] hover:text-royal transition">{bike.name}</h3>
        <p className="mt-1 text-[13px] text-zinc-500">{bike.cc} · {bike.transmission} · {bike.type}</p>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-600">{bike.desc}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-zinc-100 p-3 text-center">
          <div><p className="text-[9px] font-bold tracking-[0.14em] uppercase text-zinc-400">SRP</p><p className="font-display text-[17px] font-bold leading-tight">{peso(bike.price)}</p></div>
          <div><p className="text-[9px] font-bold tracking-[0.14em] uppercase text-zinc-400">Downpayment</p><p className="font-display text-[17px] font-bold leading-tight text-royal">{peso(bike.downpayment)}</p></div>
          <div><p className="text-[9px] font-bold tracking-[0.14em] uppercase text-zinc-400">Monthly</p><p className="font-display text-[17px] font-bold leading-tight">{peso(bike.monthly)}</p></div>
        </div>

        <div className="mt-4 flex gap-2 pt-1 mt-auto">
          <button onClick={() => { addToCart(bike); }} className="group/btn flex flex-1 items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-bold text-white transition hover:bg-brand hover:text-ink active:scale-95">
            <ShoppingCart size={16} className="transition-transform group-hover/btn:-rotate-12" /> Add to Reserve
          </button>
          <button onClick={() => setSelected(bike)} className="rounded-full border-2 border-zinc-200 px-4 text-sm font-bold hover:border-royal hover:text-royal active:scale-95 transition">Details</button>
        </div>
      </div>
      <span className="absolute bottom-0 left-0 h-1 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

export default function Catalog() {
  const { filter, setFilter } = useStore();
  const [sort, setSort] = useState<Sort>("featured");
  const [maxPrice, setMaxPrice] = useState(170000);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let list = BIKES.filter((b) =>
      (filter.brand === "All" || b.brand === filter.brand) &&
      (filter.type === "All" || b.type === filter.type) &&
      b.price <= maxPrice &&
      (filter.query === "" || `${b.name} ${b.brand} ${b.type} ${b.cc}`.toLowerCase().includes(filter.query.toLowerCase()))
    );
    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "monthly": list = [...list].sort((a, b) => a.monthly - b.monthly); break;
      case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [filter, sort, maxPrice]);

  const pill = (active: boolean) => `rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition active:scale-95 ${active ? "bg-brand text-ink shadow-lg shadow-brand/40" : "bg-white/8 text-white ring-1 ring-white/20 hover:bg-white/15 hover:text-white"}`;

  return (
    <section id="shop" className="relative scroll-mt-24 bg-[#f4f4f5] py-24 text-zinc-900 overflow-hidden">
      <p className="pointer-events-none absolute -right-4 top-8 font-display text-[9rem] font-bold uppercase leading-none text-black/[0.04] select-none hidden lg:block">Shop</p>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          <SectionHead dark kicker="Featured Motorcycles" title="Latest bikes," accent="ready to ride" sub="Check the latest motorcycles in our store — transparent SRP, downpayment and monthly terms on every unit. Visit any of our 800+ branches or reserve online." />
        </motion.div>

        {/* Filter bar */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 rounded-3xl bg-ink p-4 sm:p-5 shadow-xl shadow-black/20 sticky top-[76px] z-30">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white" />
                <input id="shop-search" value={filter.query} onChange={(e) => setFilter({ query: e.target.value })} placeholder="Search model, e.g. Click 160, NMAX, Raider…" className="w-full rounded-full border border-white/25 bg-smoke py-3 pl-11 pr-10 text-sm font-medium text-white placeholder:text-white outline-none focus:border-brand transition" />
                {filter.query && <button onClick={() => setFilter({ query: "" })} className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-brand" aria-label="Clear search"><X size={16} /></button>}
              </div>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-white/12 bg-smoke px-4 py-3 text-sm font-semibold text-white outline-none focus:border-brand cursor-pointer">
                <option value="featured">Sort: Featured</option><option value="price-asc">Price: Low → High</option><option value="price-desc">Price: High → Low</option><option value="monthly">Lowest Monthly</option><option value="rating">Top Rated</option>
              </select>
              <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition lg:hidden ${showFilters ? "bg-brand text-ink" : "bg-smoke text-white ring-1 ring-white/12"}`}><SlidersHorizontal size={15} /> Filters</button>
            </div>

            <div className={`${showFilters ? "block" : "hidden"} lg:block space-y-3`}>
              <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {BRANDS.map((b) => <button key={b} onClick={() => setFilter({ brand: b })} className={pill(filter.brand === b)}>{b}</button>)}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {TYPES.map((t) => <button key={t} onClick={() => setFilter({ type: t })} className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition active:scale-95 ${filter.type === t ? "bg-white text-ink" : "text-white ring-1 ring-white/25 hover:text-white hover:bg-white/10"}`}>{t}</button>)}
                <div className="ml-auto flex items-center gap-3 min-w-[220px]">
                  <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-white whitespace-nowrap">Max SRP · {peso(maxPrice)}</span>
                  <input type="range" min={50000} max={170000} step={5000} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} aria-label="Maximum price" style={{ "--fill": `${((maxPrice - 50000) / 120000) * 100}%` } as React.CSSProperties} className="flex-1 cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mt-6 text-sm font-semibold text-zinc-500">Showing <span className="text-royal font-bold">{results.length}</span> of {BIKES.length} motorcycles{filter.brand !== "All" && <> · <span className="text-zinc-800">{filter.brand}</span></>}{filter.type !== "All" && <> · <span className="text-zinc-800">{filter.type}</span></>}</p>

        {results.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mt-10 rounded-3xl border-2 border-dashed border-zinc-300 bg-white py-20 text-center px-6">
            <p className="font-display text-4xl font-bold uppercase">Walang mahanap?</p>
            <p className="mt-2 text-zinc-500">No bikes match those filters. Try a wider search — or inquire and we&apos;ll find your swak na motor.</p>
            <button onClick={() => { setFilter({ brand: "All", type: "All", query: "" }); setMaxPrice(170000); }} className="mt-6 rounded-full bg-brand px-7 py-3 font-bold text-ink hover:bg-royal hover:text-white active:scale-95 transition">Reset all filters</button>
          </motion.div>
        ) : (
          <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((b, i) => <BikeCard key={b.id} bike={b} i={i} />)}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
