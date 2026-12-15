import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/store/StoreContext";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const condensed = Barlow_Condensed({ variable: "--font-barlow-condensed", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  icons: { icon: "/motortrade-logo.webp" },
  title: "Motortrade Philippines — Motorsiklo Sigurado, Alaga Ka Dito!",
  description: "The Philippines' leading motorcycle dealer. Honda, Yamaha, Suzuki, Kawasaki, KTM & KYMCO with easy flexible loans, genuine parts and 800+ branches nationwide.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${condensed.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ink text-zinc-100">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
