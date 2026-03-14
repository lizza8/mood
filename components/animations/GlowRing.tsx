"use client";

import { motion } from "framer-motion";

type GlowRingProps = {
  size?: number;
  progress?: number;
  color?: string;
};

export default function GlowRing({
  size = 140,
  progress = 0.72,
  color = "#00FFF5",
}: GlowRingProps) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - circumference * progress;

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="10"
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-3xl text-white">{Math.round(progress * 100)}%</span>
        <span className="text-xs uppercase tracking-[0.2em] text-white/70">
          Streak
        </span>
      </div>
    </div>
  );
}
