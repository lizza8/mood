"use client";

import { motion } from "framer-motion";
import type { HTMLAttributes } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  glowColor?: string;
};

export default function GlassCard({
  className,
  glowColor = "rgba(255,46,99,0.45)",
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      className={`glass-panel relative overflow-hidden p-5 ${className ?? ""}`}
      style={{ boxShadow: `0 0 40px ${glowColor}` }}
      {...props}
    >
      <div className="absolute -top-10 right-0 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
