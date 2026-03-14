"use client";

import { motion } from "framer-motion";
import { feedItems } from "../../lib/data/feed";
import { staggerContainer, fadeUp } from "../../lib/motion/variants";
import GlassCard from "../ui/GlassCard";

export default function VibeFeed() {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={fadeUp}>
        <h2 className="font-display text-4xl uppercase text-white text-glow sm:text-5xl">
          Vibe Feed
        </h2>
        <p className="mt-2 text-sm text-white/80">
          Remix the latest bursts from the community.
        </p>
      </motion.div>

      <div className="columns-2 gap-4 space-y-4 sm:columns-3">
        {feedItems.map((item) => (
          <motion.div key={item.id} variants={fadeUp} className="break-inside-avoid">
            <GlassCard
              className={`relative overflow-hidden bg-gradient-to-br ${item.gradient}`}
              glowColor="rgba(0,255,245,0.4)"
            >
              <div className="absolute inset-0 bg-black/30" />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                  {item.user}
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/70">
                  {item.vibe}
                </p>
                <button
                  className="mt-4 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white"
                  aria-label={`Remix ${item.title}`}
                >
                  Remix
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
