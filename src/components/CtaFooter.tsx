"use client";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Music2, MapPin, Phone, Mail } from "lucide-react";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" /></svg>);
}
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>);
}
function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8 0-1.6-.1-3.2-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" /></svg>);
}
import Image from "next/image";
import { BRANDS } from "@/data/bikes";
import { useStore, scrollToShop } from "@/store/StoreContext";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  const { showToast } = useStore();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-royal via-royal to-royal-dark pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="clip-slant relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark px-8 py-14 sm:px-14 shadow-2xl shadow-brand/30">
            <p className="pointer-events-none absolute -right-6 -top-10 font-display text-[13rem] font-bold italic leading-none text-black/[0.08] select-none">GO!</p>
            <div className="absolute inset-x-0 bottom-10 h-16 bg-speed opacity-40" />
            <div className="relative max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.32em] uppercase text-royal">Planning to buy a motorcycle?</p>
              <h2 className="mt-3 font-display uppercase leading-[0.92] text-5xl sm:text-6xl font-bold text-ink">Your dream bike is <span className="italic text-royal">one inquiry</span> away</h2>
              <p className="mt-4 text-ink/75 max-w-lg">Inquire now to know more — or apply for a loan with easy, flexible processing. It&apos;s faster than you think, Ka-Moto.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button onClick={() => showToast("Inquiry form started — a Motortrade advisor will reach out within 1 business day")} className="group flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 font-bold text-white shadow-xl hover:bg-royal-dark active:scale-95 transition">Inquire Now <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></button>
                <button onClick={() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })} className="rounded-full border-2 border-ink/50 px-7 py-3.5 font-bold text-ink hover:bg-ink/10 active:scale-95 transition">Apply for a Loan</button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SOCIALS = [
  { icon: FacebookIcon, label: "Facebook", href: "https://www.facebook.com/MotortradePh/" },
  { icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/motortradeph/" },
  { icon: YoutubeIcon, label: "YouTube", href: "https://www.youtube.com/@MotortradePH/" },
  { icon: Music2, label: "TikTok", href: "https://www.tiktok.com/@motortradeph" },
];

export default function Footer() {
  const { setFilter } = useStore();
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-royal-dark to-[#090e45] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="relative h-12 w-[230px]">
              <Image src="/motortrade-logo.webp" alt="Motortrade Philippines" fill sizes="230px" className="object-contain object-left" />
            </div>
            <p className="mt-5 font-display text-xl font-bold uppercase text-white">Motorsiklo sigurado,<br /><span className="text-brand">alaga ka dito!</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white">Committed to total customer satisfaction for every Ka-Moto — sales, genuine parts, service and financing nationwide.</p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} whileHover={{ y: -4, rotate: -6 }} whileTap={{ scale: 0.9 }} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:border-brand hover:bg-brand hover:text-ink transition-colors"><s.icon size={18} /></motion.a>
              ))}
            </div>
          </div>

          <nav>
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-white">Shop</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {BRANDS.slice(1).map((b) => (
                <li key={b}><button onClick={() => { setFilter({ brand: b }); scrollToShop(); }} className="group flex items-center gap-1 text-white hover:text-brand transition">{b} Motorcycles <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition" /></button></li>
              ))}
            </ul>
          </nav>

          <nav>
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-white">Company</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white">
              {[["About Us", "#why"], ["Promotions", "#promos"], ["Services", "#services"], ["Loan Calculator", "#calculator"], ["Find a Store", "#stores"], ["Careers", "https://forms.motortrade.com.ph/careers"], ["My Portal", "https://cportal.motortrade.com.ph/"]].map(([label, href]) => (
                <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hover:text-brand transition">{label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-white">Contact Info</p>
            <ul className="mt-4 space-y-3.5 text-[15px] text-white">
              <li className="flex gap-2.5"><MapPin size={17} className="mt-0.5 shrink-0 text-brand" /> Motortrade Center, 14th Floor, 105 EDSA Highway Hills, Mandaluyong City 1550</li>
              <li className="flex gap-2.5 items-center"><Phone size={17} className="shrink-0 text-brand" /> Customer Care · (02) 8537-6900 loc. 1420</li>
              <li className="flex gap-2.5 items-center"><Mail size={17} className="shrink-0 text-brand" /> customercare@motortrade.com.ph</li>
            </ul>
            <p className="mt-5 rounded-2xl bg-white/[0.04] p-4 text-sm text-white ring-1 ring-white/[0.07]">Partners: <span className="text-white font-semibold">Bank of Makati · Fundline Finance · Northpoint Development Bank</span></p>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white">
          <p>© {new Date().getFullYear()} Motortrade Philippines. Concept redesign built with Next.js.</p>
          <p className="flex gap-5"><a href="#" className="hover:text-brand transition">Privacy Policy</a><a href="#faq" className="hover:text-brand transition">FAQs</a><a href="#home" className="hover:text-brand transition">Back to top ↑</a></p>
        </div>
      </div>
      <p className="pointer-events-none select-none text-center font-display text-[18vw] font-bold uppercase leading-[0.75] text-white/[0.035] -mb-[4vw]">Motortrade</p>
    </footer>
  );
}
