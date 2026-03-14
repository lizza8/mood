"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { moods } from "../../lib/data/moods";
import { useVibeStore } from "../../lib/store/useVibeStore";
import { staggerContainer, fadeUp } from "../../lib/motion/variants";
import MoodOrb from "../ui/MoodOrb";
import KineticText from "../animations/KineticText";

export default function MoodSelector() {
  const { mood, setMood } = useVibeStore();
  const [burstText, setBurstText] = useState("");

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="flex flex-col items-center gap-8 text-center"
    >
      <KineticText
        text="What's the energy today?"
        as="h2"
        className="text-glow font-display text-4xl uppercase tracking-[0.1em] sm:text-5xl"
      />
      <motion.div variants={fadeUp} className="relative">
        <MoodOrb onBurst={setBurstText} />
      </motion.div>
      <motion.div
        variants={fadeUp}
        className="flex flex-wrap items-center justify-center gap-3"
      >
        {moods.map((item) => (
          <button
            key={item.id}
            onClick={() => setMood(item.id)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              mood.id === item.id
                ? "border-white/70 bg-white/15 shadow-neonPink"
                : "border-white/20 bg-black/30"
            }`}
            aria-label={`Select ${item.label} mood`}
          >
            {item.label}
          </button>
        ))}
      </motion.div>
      <AnimatePresence>
        {burstText && (
          <motion.div
            key={burstText}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mx-6 rounded-3xl border border-white/20 bg-black/70 px-6 py-8 text-center shadow-neonPink"
            >
              <p className="font-display text-4xl uppercase text-white text-glow">
                {burstText}
              </p>
              <button
                className="mt-6 rounded-full border border-white/30 bg-white/10 px-6 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white"
                onClick={() => setBurstText("")}
                aria-label="Close vibe detected overlay"
              >
                Lets Burst
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
