"use client";

import { motion } from "framer-motion";
import { Home, Sparkles, Grid2X2, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/burst", label: "Bursts", icon: Sparkles },
  { href: "/feed", label: "Feed", icon: Grid2X2 },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <motion.nav
      className="fixed bottom-4 left-1/2 z-20 w-[92%] max-w-lg -translate-x-1/2 rounded-full border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center gap-1 text-xs uppercase tracking-[0.2em]"
              aria-label={item.label}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                  active
                    ? "border-white/60 bg-white/10 shadow-neonPink"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <Icon className="h-5 w-5 text-white" />
              </div>
              <span className={active ? "text-white" : "text-white/60"}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
