"use client";

import { motion, type PanInfo } from "framer-motion";
import { useMemo, useState } from "react";
import { moods } from "../../lib/data/moods";
import { useVibeStore } from "../../lib/store/useVibeStore";
import ParticleBurst from "../animations/ParticleBurst";

type MoodOrbProps = {
  onBurst?: (text: string) => void;
};

export default function MoodOrb({ onBurst }: MoodOrbProps) {
  const { mood, setMood } = useVibeStore();
  const [burstKey, setBurstKey] = useState(0);
  const vibeClass = useMemo(
    () => `bg-gradient-to-br ${mood.gradient}`,
    [mood]
  );

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const { x, y } = info.offset;
    if (Math.hypot(x, y) < 40) return;
    let nextMoodId = mood.id;
    if (y > 80 && x < -20) {
      nextMoodId = "angry";
    } else if (y > 60) {
      nextMoodId = "moody";
    } else if (y < -60) {
      nextMoodId = "happy";
    } else if (x > 60) {
      nextMoodId = "energetic";
    } else if (x < -60) {
      nextMoodId = "chill";
    }
    setMood(nextMoodId);
    setBurstKey((prev) => prev + 1);
    const nextMood = moods.find((item) => item.id === nextMoodId) ?? mood;
    onBurst?.(nextMood.burstText);
  };

  return (
    <div className="relative flex flex-col items-center gap-6">
      <motion.div
        drag
        dragElastic={0.6}
        dragConstraints={{ left: -40, right: 40, top: -40, bottom: 40 }}
        onDragEnd={handleDragEnd}
        whileTap={{ scale: 0.95 }}
        className={`relative flex h-56 w-56 items-center justify-center rounded-full border border-white/20 shadow-neonPink sm:h-72 sm:w-72 ${vibeClass}`}
        aria-label="Mood orb. Drag to select your vibe."
      >
        <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl" />
        <ParticleBurst key={burstKey} color={mood.color} count={24} />
        <div className="relative z-10 text-center">
          <p className="font-display text-5xl uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]">
            {mood.label}
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.35em] text-white/70">
            drag to shift vibe
          </p>
        </div>
      </motion.div>
    </div>
  );
}
