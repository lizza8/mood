"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import KineticText from "../animations/KineticText";

export default function TopNav() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-20 mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FF2E63] via-[#D600F9] to-[#00FFF5] shadow-neonPink">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <KineticText
          text="VIBE BURST"
          as="h1"
          className="font-display text-3xl uppercase tracking-[0.15em] text-white neon-outline"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          className="rounded-full border border-white/20 bg-black/40 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-neonPurple"
          aria-label="Toggle sound"
        >
          Sound
        </button>
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#00FFF5] to-[#FFEA00] shadow-neonCyan" />
      </div>
    </motion.header>
  );
}
