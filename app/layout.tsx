import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import AnimatedBackground from "../components/animations/AnimatedBackground";
import TopNav from "../components/sections/TopNav";
import BottomNav from "../components/sections/BottomNav";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "VIBE BURST",
  description:
    "Explode your day with color, vibes & instant creative fuel.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden bg-black text-white font-body">
        <AnimatedBackground />
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-28 pt-20 sm:px-6">
          <TopNav />
          <main className="flex-1">{children}</main>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
