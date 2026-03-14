"use client";

import { motion } from "framer-motion";
import type { ButtonHTMLAttributes } from "react";

type NeonButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  glowColor?: string;
};

export default function NeonButton({
  className,
  glowColor = "#FF2E63",
  children,
  ...props
}: NeonButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative overflow-hidden rounded-full border border-white/20 bg-black/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(255,46,99,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
        className ?? ""
      }`}
      style={{ boxShadow: `0 0 30px ${glowColor}` }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/30 to-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.button>
  );
}
