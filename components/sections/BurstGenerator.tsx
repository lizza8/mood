"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { burstTemplates } from "../../lib/data/bursts";
import { useVibeStore } from "../../lib/store/useVibeStore";
import { fadeUp, staggerContainer } from "../../lib/motion/variants";
import BurstCard from "../ui/BurstCard";
import MagneticButton from "../ui/MagneticButton";
import ParticleBurst from "../animations/ParticleBurst";

function getRandomBursts() {
  const shuffled = [...burstTemplates].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4);
}

export default function BurstGenerator() {
  const { mood, setLastBurstId } = useVibeStore();
  const [burstSet, setBurstSet] = useState(() => getRandomBursts());
  const [burstKey, setBurstKey] = useState(0);

  const accent = useMemo(() => mood.color, [mood]);

  const handleGenerate = () => {
    const next = getRandomBursts();
    setBurstSet(next);
    setLastBurstId(next[0]?.id ?? null);
    setBurstKey((prev) => prev + 1);
  };

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="relative flex flex-col gap-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 px-6 py-10 text-center shadow-neonPink">
        <ParticleBurst key={burstKey} color={accent} count={26} />
        <motion.h2
          variants={fadeUp}
          className="font-display text-4xl uppercase text-white text-glow sm:text-5xl"
        >
          Burst Generator
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-3 text-sm text-white/80"
        >
          Your vibe color ignites instant creative fuel. Tap a burst below.
        </motion.p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {burstSet.map((template) => (
          <motion.div key={template.id} variants={fadeUp}>
            <BurstCard template={template} accent={accent} />
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <MagneticButton onClick={handleGenerate} aria-label="Generate another burst">
          Generate Another
        </MagneticButton>
        <button
          className="rounded-full border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:scale-105"
          aria-label="Share burst"
        >
          Share
        </button>
        <button
          className="rounded-full border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:scale-105"
          aria-label="Export burst"
        >
          Export
        </button>
      </div>
    </motion.section>
  );
}
