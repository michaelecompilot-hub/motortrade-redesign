# Motortrade Philippines — Redesigned (Next.js)

A modern e-commerce redesign of [motortrade.com.ph](https://motortrade.com.ph), rebuilt with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + Lucide**.

Motortrade's current identity from motortrade.com.ph is preserved faithfully: the official yellow **Motortrade®** logo (`public/motortrade-logo.webp`, taken directly from the live site), **yellow `#FFDD00`** as the primary brand color, **royal blue `#1C24AA`** as the secondary (mirroring the live site's yellow→blue button hovers), on black/white. This is elevated into a slick, animated storefront: rotating hero showcase, animated catalogue filtering, working reservation cart, quick-view loan estimates, an interactive loan calculator, store finder, services tabs, FAQ accordion, and scroll-triggered motion throughout.

## Run it

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## What's inside

| Section | Highlights |
|---|---|
| **Header** | Scroll progress bar, hide-on-scroll utility strip, brand mega-menu, favorites & reservation counters, animated mobile menu |
| **Hero** | Auto-rotating featured bikes (Click 160 / NMAX / ADV 160) with parallax, spec strip, progress indicators, bike finder (type + brand → filters the shop), brand marquee |
| **Featured Motorcycles** | Modern 3D cover-flow carousel (PCX160, ADV160, Sniper155, NMAX, Raider R150, Click 160) with perspective tilt, receding side slides, spring motion, autoplay with pause-on-hover, swipe/drag, arrows, dots + progress, giant backdrop brand word, and Details/Reserve actions |
| **List of Motorcycles** | 16 real motorcycles with SRP / downpayment / monthly from motortrade.com.ph; live search, brand & type filters, price-range slider, 5 sort modes, animated grid re-layout |
| **Quick view** | Specs, features, and per-bike monthly estimates for 24/36/48-month terms |
| **Reservation cart** | Slide-in drawer with quantity controls, SRP/downpayment/monthly totals, mock checkout with reference number |
| **Promos** | Blue Tag, Casa Service Package, Motor Protect cards |
| **Why Motortrade** | Animated counters (800+ branches, 600+ service shops) and value props |
| **Services** | Animated tabs: Insurance (Motor Protect), LTRS registration, Maintenance & Repair |
| **Loan calculator** | Interactive sliders (downpayment %, term, rate) with live monthly computation |
| **Find Us / FAQ** | Searchable branch finder, testimonials, animated FAQ accordion |
| **CTA + Footer** | Inquiry banner, full sitemap footer, socials, partner banks |

## Notes

- Product imagery is hot-linked from `motortrade.com.ph` (see `next.config.ts` remote patterns) — the same photos/prices as the live catalogue.
- Cart, favorites and filters are client-side state (`src/store/StoreContext.tsx`); wire `addToCart`/checkout to a real backend or the Motortrade inquiry/loan forms for production.
- Animations respect `prefers-reduced-motion`.
