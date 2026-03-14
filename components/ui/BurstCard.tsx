"use client";

import { motion } from "framer-motion";
import type { BurstTemplate } from "../../lib/data/bursts";

type BurstCardProps = {
  template: BurstTemplate;
  accent: string;
};

export default function BurstCard({ template, accent }: BurstCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="glass-panel relative overflow-hidden border border-white/10 p-5"
      style={{ boxShadow: `0 0 35px ${accent}` }}
    >
      <div
        className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-40 blur-2xl"
        style={{ backgroundColor: accent }}
      />
      <span className="text-xs uppercase tracking-[0.3em] text-white/70">
        {template.type}
      </span>
      <h3 className="mt-2 font-display text-3xl uppercase text-white">
        {template.title}
      </h3>
      <p className="mt-3 text-sm text-white/80">{template.copy}</p>
      <button
        className="mt-5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        aria-label={`${template.cta} burst`}
      >
        {template.cta}
      </button>
    </motion.div>
  );
}
