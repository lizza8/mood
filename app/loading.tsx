"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        className="h-24 w-24 rounded-full border border-white/20 bg-gradient-to-br from-[#FF2E63] via-[#D600F9] to-[#00FFF5] shadow-neonPink"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
      />
    </div>
  );
}
