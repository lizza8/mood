"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-vibe-conic opacity-80"
        style={{ backgroundSize: "220% 220%" }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-0 bg-vibe-radial opacity-70 mix-blend-screen"
        style={{ backgroundSize: "200% 200%" }}
        animate={{
          backgroundPosition: ["50% 0%", "50% 100%", "50% 0%"],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="noise-layer opacity-60" />
    </div>
  );
}
