export type BikeType = "Regular Bike" | "Big Bike" | "Tri-Wheeler" | "Electric";

export interface Bike {
  id: string;
  name: string;
  brand: "Honda" | "Yamaha" | "Suzuki" | "Kawasaki" | "KTM" | "KYMCO" | "Bajaj";
  type: BikeType;
  price: number;
  downpayment: number;
  monthly: number;
  cc: string;
  fuel: string;
  transmission: string;
  tag?: string;
  rating: number;
  reviews: number;
  image: string;
  desc: string;
  features: string[];
  featured?: boolean;
}

export const BRANDS = ["All", "Honda", "Yamaha", "Suzuki", "Kawasaki", "KTM", "KYMCO", "Bajaj"] as const;
export const TYPES: Array<"All" | BikeType> = ["All", "Regular Bike", "Big Bike", "Tri-Wheeler", "Electric"];

export const BIKES: Bike[] = [
  {
    id: "click160", name: "Honda Click 160", brand: "Honda", type: "Regular Bike",
    price: 116900, downpayment: 12000, monthly: 6100, cc: "157cc", fuel: "PGM-Fi · 46.8 km/L", transmission: "CVT Automatic",
    tag: "Best Seller", rating: 4.9, reviews: 412,
    image: "https://motortrade.com.ph/wp-content/uploads/2025/10/CLICK160-ACB160CBTS-MSR.jpg",
    desc: "Sporty and fuel-efficient 160cc scooter with a liquid-cooled eSP+ engine — the evolution of supreme riding.",
    features: ["157cc eSP+ liquid-cooled", "Idling stop system", "USB charger", "Full digital meter"],
    featured: true,
  },
  {
    id: "nmax", name: "Yamaha New NMAX", brand: "Yamaha", type: "Regular Bike",
    price: 155900, downpayment: 17000, monthly: 7200, cc: "155cc", fuel: "VVA · 48 km/L", transmission: "CVT Automatic",
    tag: "New", rating: 4.8, reviews: 286,
    image: "https://motortrade.com.ph/wp-content/uploads/2025/02/NMAX-BUA1-BK.jpg",
    desc: "The popular urban scooter known for its compact agility and premium maxi-scooter comfort.",
    features: ["155cc Blue Core VVA", "ABS braking", "Smart Key system", "Large under-seat storage"],
    featured: true,
  },
  {
    id: "adv160", name: "Honda ADV 160", brand: "Honda", type: "Regular Bike",
    price: 166900, downpayment: 15000, monthly: 7800, cc: "157cc", fuel: "PGM-Fi · 45 km/L", transmission: "CVT Automatic",
    tag: "Adventure", rating: 4.9, reviews: 198,
    image: "https://motortrade.com.ph/wp-content/uploads/2022/10/3-1.jpg",
    desc: "A new-generation adventure scooter built for rough city streets — taller stance, longer travel suspension.",
    features: ["157cc eSP+ engine", "HSTC traction control", "Adjustable windscreen", "Telescopic front fork"],
    featured: true,
  },
  {
    id: "pcx160", name: "Honda PCX160 ABS", brand: "Honda", type: "Regular Bike",
    price: 154900, downpayment: 16000, monthly: 7200, cc: "157cc", fuel: "PGM-Fi · 47 km/L", transmission: "CVT Automatic",
    rating: 4.8, reviews: 231,
    image: "https://motortrade.com.ph/wp-content/uploads/2025/04/PCX-BLACK-RS.jpg",
    desc: "Elevate your daily ride with premium styling, a refined eSP+ engine and all-around LED lighting.",
    features: ["157cc eSP+", "ABS front brake", "Smart Key + answer back", "LED headlight"],
  },
  {
    id: "click125", name: "Honda Click 125", brand: "Honda", type: "Regular Bike",
    price: 81900, downpayment: 3500, monthly: 4100, cc: "125cc", fuel: "PGM-Fi · 52 km/L", transmission: "CVT Automatic",
    tag: "Low Down", rating: 4.7, reviews: 503,
    image: "https://motortrade.com.ph/wp-content/uploads/2023/07/CLICK-125i-2.jpg",
    desc: "Fresh two-tone design, striking new colors and legendary Honda fuel efficiency for every Ka-Moto.",
    features: ["125cc PGM-Fi", "CBS braking", "Idling stop", "Digital meter panel"],
  },
  {
    id: "beat", name: "Honda BeAT Premium", brand: "Honda", type: "Regular Bike",
    price: 74700, downpayment: 2900, monthly: 3700, cc: "110cc", fuel: "PGM-Fi · 57 km/L", transmission: "CVT Automatic",
    tag: "Budget Pick", rating: 4.6, reviews: 618,
    image: "https://motortrade.com.ph/wp-content/uploads/2023/10/white-premium.jpg",
    desc: "Colorful, fun and exciting — the BeAT Premium brings style and serious tipid to your daily commute.",
    features: ["110cc eSP", "Combi brake system", "Side stand switch", "Eco indicator"],
  },
  {
    id: "gravis", name: "Yamaha Mio Gravis", brand: "Yamaha", type: "Regular Bike",
    price: 84900, downpayment: 4400, monthly: 4200, cc: "125cc", fuel: "Blue Core · 50 km/L", transmission: "CVT Automatic",
    rating: 4.6, reviews: 174,
    image: "https://motortrade.com.ph/wp-content/uploads/2020/01/GRAVIS-1.jpg",
    desc: "An endless pursuit of refinement — go beyond your limits with hybrid assist and premium touches.",
    features: ["125cc Blue Core + hybrid", "Electric power socket", "Large footboard", "LED headlight"],
  },
  {
    id: "raider", name: "Suzuki Raider R150 Fi", brand: "Suzuki", type: "Regular Bike",
    price: 121900, downpayment: 7000, monthly: 5800, cc: "147cc", fuel: "Fuel Injection", transmission: "6-Speed Manual",
    tag: "Hyper Underbone", rating: 4.8, reviews: 342,
    image: "https://motortrade.com.ph/wp-content/uploads/2018/09/3-20.jpg",
    desc: "The pinnacle of hyper underbones — fuel-injected performance with race-bred acceleration.",
    features: ["147cc DOHC fuel-injected", "6-speed transmission", "Disc brake front & rear", "Full digital meter"],
  },
  {
    id: "mioi125", name: "Yamaha Mio i 125", brand: "Yamaha", type: "Regular Bike",
    price: 75900, downpayment: 4000, monthly: 3900, cc: "125cc", fuel: "Blue Core · 51 km/L", transmission: "CVT Automatic",
    rating: 4.5, reviews: 289,
    image: "https://motortrade.com.ph/wp-content/uploads/2018/09/1-66.jpg",
    desc: "Riding evolution has come a long way — own a design-forward, fuel-sipping city companion.",
    features: ["125cc Blue Core", "Eco-friendly engine", "Lightweight body", "Self-stand switch"],
  },
  {
    id: "miogear", name: "Yamaha Mio Gear", brand: "Yamaha", type: "Regular Bike",
    price: 79400, downpayment: 4000, monthly: 4000, cc: "125cc", fuel: "Blue Core · 50 km/L", transmission: "CVT Automatic",
    rating: 4.6, reviews: 201,
    image: "https://motortrade.com.ph/wp-content/uploads/2021/01/2-3.jpg",
    desc: "Designed to traverse the rugged concrete city — built tough with functional, outdoorsy spirit.",
    features: ["125cc Blue Core", "Tough & rugged design", "Wide footboard", "Helmet hook"],
  },
  {
    id: "sniper", name: "Yamaha Sniper155", brand: "Yamaha", type: "Regular Bike",
    price: 125900, downpayment: 11000, monthly: 6000, cc: "155cc", fuel: "VVA · Fuel Injection", transmission: "6-Speed Manual",
    tag: "Sport", rating: 4.8, reviews: 263,
    image: "https://motortrade.com.ph/wp-content/uploads/2021/09/SNIPER155BAY6-MBL.jpg",
    desc: "Greater acceleration, light and agile handling — a sporty underbone with a 155cc VVA heart.",
    features: ["155cc VVA fuel-injected", "Assist & slipper clutch", "LCD meter", "LED tailight"],
  },
  {
    id: "giorno", name: "Honda Giorno+", brand: "Honda", type: "Regular Bike",
    price: 108000, downpayment: 10000, monthly: 5400, cc: "125cc", fuel: "PGM-Fi · 54 km/L", transmission: "CVT Automatic",
    tag: "Fashion", rating: 4.7, reviews: 156,
    image: "https://motortrade.com.ph/wp-content/uploads/2025/01/1-4.jpg",
    desc: "Designed for the fashion-forward — a charming neo-retro scooter with modern efficiency.",
    features: ["125cc eSP", "All-LED lighting", "USB charging port", "Anti-theft alarm"],
  },
  {
    id: "fazzio", name: "Yamaha Mio Fazzio", brand: "Yamaha", type: "Regular Bike",
    price: 92900, downpayment: 7000, monthly: 4500, cc: "125cc", fuel: "Blue Core Hybrid", transmission: "CVT Automatic",
    rating: 4.7, reviews: 187,
    image: "https://motortrade.com.ph/wp-content/uploads/2022/08/1-2-1.jpg",
    desc: "An icon of this generation's uniqueness — hybrid efficiency wrapped in retro-modern style.",
    features: ["125cc Blue Core Hybrid", "Smart Key", "Pocket & glove box", "Digital meter"],
  },
  {
    id: "tmx", name: "Honda TMX 125 Alpha", brand: "Honda", type: "Tri-Wheeler",
    price: 57300, downpayment: 3100, monthly: 3100, cc: "125cc", fuel: "OHV · 55 km/L", transmission: "4-Speed Manual",
    tag: "Pang-kabuhayan", rating: 4.6, reviews: 431,
    image: "https://motortrade.com.ph/wp-content/uploads/2021/03/TMX-2.jpg",
    desc: "Powered by the legendary Overhead Valve engine — dependable pang-negosyo workhorse.",
    features: ["125cc OHV engine", "Heavy-duty frame", "Electric starter", "Sidecar-ready"],
  },
  {
    id: "barako", name: "Kawasaki Barako 175", brand: "Kawasaki", type: "Tri-Wheeler",
    price: 95000, downpayment: 3500, monthly: 4900, cc: "177cc", fuel: "OHV · Electric Start", transmission: "4-Speed Manual",
    rating: 4.7, reviews: 352,
    image: "https://motortrade.com.ph/wp-content/uploads/2018/09/2-27.jpg",
    desc: "A reliable tricycle motorcycle trusted by Filipino drivers for decades — now with electric start.",
    features: ["177cc OHV engine", "Electric starter", "Heavy-duty clutch", "Large fuel tank"],
  },
  {
    id: "ct125", name: "Kawasaki Bajaj CT125", brand: "Kawasaki", type: "Tri-Wheeler",
    price: 59000, downpayment: 2200, monthly: 3100, cc: "125cc", fuel: "DTS-i · 65 km/L", transmission: "4-Speed Manual",
    tag: "Lowest Down", rating: 4.5, reviews: 298,
    image: "https://motortrade.com.ph/wp-content/uploads/2018/09/1-40.jpg",
    desc: "The newest hero of Filipino tricycle drivers — legendary tipid with proven durability.",
    features: ["125cc DTS-i engine", "Best-in-class mileage", "Sturdy frame", "Comfortable saddle"],
  },
];

export const peso = (n: number) =>
  "₱" + n.toLocaleString("en-PH", { maximumFractionDigits: 0 });

export const STORES = [
  { name: "Motortrade EDSA Mandaluyong", city: "Mandaluyong City", branch: "Flagship · Casa Service", phone: "(02) 8537-6900", dist: "1.2 km" },
  { name: "Motortrade Caloocan", city: "Caloocan City", branch: "Sales · Service · Parts", phone: "(02) 8367-1120", dist: "8.4 km" },
  { name: "Motortrade Quezon City", city: "Quezon City", branch: "Sales · Service · Parts", phone: "(02) 8921-4450", dist: "12.1 km" },
  { name: "Motortrade Cavite", city: "Dasmariñas, Cavite", branch: "Sales · Service", phone: "(046) 416-2280", dist: "28.6 km" },
  { name: "Motortrade Cebu", city: "Cebu City", branch: "Sales · Service · Parts", phone: "(032) 415-8890", dist: "554 km" },
  { name: "Motortrade Davao", city: "Davao City", branch: "Sales · Service · Parts", phone: "(082) 224-1175", dist: "956 km" },
];

export const FAQS = [
  { q: "What are the requirements to apply for a motorcycle loan?", a: "Bring 2 valid government IDs, proof of income (payslip, COE, or business permits for self-employed), and proof of billing. Motortrade offers same-day approval for qualified applicants at any of our 800+ branches." },
  { q: "Can I apply online?", a: "Yes. Use the loan calculator on this page to estimate your monthly, then tap 'Apply for a Loan' — or inquire through the forms and our team will call you back within one business day." },
  { q: "Do you sell pre-owned motorcycles?", a: "Yes — inspected, reconditioned pre-owned units with flexible terms are available in-store and through our Pre-Owned section. Every unit passes our multi-point inspection and Casa service check." },
  { q: "Are genuine parts and services available nationwide?", a: "Absolutely. With 600+ service shops and all-original parts from Honda, Yamaha, Suzuki, Kawasaki and more, maintenance, CVT cleaning and repairs are available wherever you are in the Philippines." },
  { q: "What is the Blue Tag promo?", a: "Blue Tag units carry special promo pricing and flexible downpayment schemes. Look for the Blue Tag badge in the catalogue or ask any branch for current Blue Tag deals." },
];
