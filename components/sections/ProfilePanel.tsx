"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../../lib/motion/variants";
import GlowRing from "../animations/GlowRing";
import GlassCard from "../ui/GlassCard";

const badges = ["Cosmic Starter", "Burst Master", "Glow Streak", "Remix Hero"];

export default function ProfilePanel() {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <motion.div variants={fadeUp}>
        <h2 className="font-display text-4xl uppercase text-white text-glow sm:text-5xl">
          Profile + Streaks
        </h2>
        <p className="mt-2 text-sm text-white/80">
          Track your daily bursts and unlock neon badges.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="flex justify-center">
        <GlowRing progress={0.83} color="#39FF14" />
      </motion.div>

      <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-2">
        {badges.map((badge) => (
          <GlassCard key={badge} glowColor="rgba(255,234,0,0.4)">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                  badge
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase text-white">
                  {badge}
                </h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#FFEA00] via-[#FF2E63] to-[#D600F9] shadow-neonPink" />
            </div>
          </GlassCard>
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <h3 className="font-display text-3xl uppercase text-white">
          Collected Bursts
        </h3>
        <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={`collect-${index}`}
              className="min-w-[160px] rounded-3xl border border-white/10 bg-gradient-to-br from-[#FF2E63] via-[#D600F9] to-[#00FFF5] p-4 shadow-neonPink"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                Burst #{index + 1}
              </p>
              <p className="mt-3 text-sm text-white">
                Neon wallpaper remix
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
