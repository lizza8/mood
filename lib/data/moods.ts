export type Mood = {
  id: "happy" | "chill" | "energetic" | "moody" | "angry";
  label: string;
  description: string;
  color: string;
  gradient: string;
  burstText: string;
};

export const moods: Mood[] = [
  {
    id: "happy",
    label: "Hyper Happy",
    description: "Sun-bursted, glowing, ready to sparkle.",
    color: "#FFEA00",
    gradient: "from-[#FFEA00] via-[#FF2E63] to-[#00FFF5]",
    burstText: "VIBE DETECTED: HYPER HAPPY!",
  },
  {
    id: "chill",
    label: "Neon Chill",
    description: "Cool waves, smooth glow, soft energy.",
    color: "#00FFF5",
    gradient: "from-[#00FFF5] via-[#A020F0] to-[#FF2E63]",
    burstText: "VIBE DETECTED: NEON CHILL!",
  },
  {
    id: "energetic",
    label: "Electric Energy",
    description: "High voltage, fast heartbeat, ready to burst.",
    color: "#FF2E63",
    gradient: "from-[#FF2E63] via-[#FFEA00] to-[#D600F9]",
    burstText: "VIBE DETECTED: ELECTRIC ENERGY!",
  },
  {
    id: "moody",
    label: "Cosmic Moody",
    description: "Purple smoke, dreamy power, deep focus.",
    color: "#A020F0",
    gradient: "from-[#A020F0] via-[#D600F9] to-[#00FFF5]",
    burstText: "VIBE DETECTED: COSMIC MOODY!",
  },
  {
    id: "angry",
    label: "Crimson Charge",
    description: "Red cracks, bold energy, ready to release.",
    color: "#FF3B30",
    gradient: "from-[#FF3B30] via-[#FF2E63] to-[#FFEA00]",
    burstText: "VIBE DETECTED: CRIMSON CHARGE!",
  },
];
