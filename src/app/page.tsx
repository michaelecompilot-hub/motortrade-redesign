import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import Catalog from "@/components/Catalog";
import Promos from "@/components/Promos";
import Why from "@/components/Why";
import Services from "@/components/Services";
import LoanCalculator from "@/components/LoanCalculator";
import StoresFaq from "@/components/StoresFaq";
import Footer, { CtaBanner } from "@/components/CtaFooter";
import { CartDrawer, QuickView, Toast } from "@/components/Overlays";

export const metadata: Metadata = {
  title: "Motortrade Philippines — Motorsiklo Sigurado, Alaga Ka Dito!",
  description: "Shop brand-new Honda, Yamaha, Suzuki, Kawasaki motorcycles with flexible loans, genuine parts and 800+ branches nationwide.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-ink">
      <Header />
      <main>
        <Hero />
        <FeaturedCarousel />
        <Catalog />
        <Promos />
        <Why />
        <Services />
        <LoanCalculator />
        <StoresFaq />
        <CtaBanner />
      </main>
      <Footer />

      {/* Floating Messenger-style chat */}
      <a href="https://m.me/MotortradePH" target="_blank" rel="noreferrer" aria-label="Chat with Motortrade on Messenger"
        className="group fixed bottom-6 right-6 z-[60] flex items-center gap-0 rounded-full bg-brand p-4 text-ink shadow-2xl shadow-brand/50 animate-pulse-ring hover:bg-royal hover:text-white active:scale-90 transition-all max-w-[60px] hover:max-w-[220px] overflow-hidden">
        <MessageCircle size={24} className="shrink-0" />
        <span className="whitespace-nowrap pl-0 opacity-0 group-hover:pl-2.5 group-hover:opacity-100 transition-all duration-300 text-sm font-bold">Chat with us</span>
      </a>

      <CartDrawer />
      <QuickView />
      <Toast />
    </div>
  );
}
