export type BurstTemplate = {
  id: string;
  type: "prompt" | "wallpaper" | "affirmation" | "minigame";
  title: string;
  copy: string;
  cta: string;
};

export const burstTemplates: BurstTemplate[] = [
  {
    id: "prompt-1",
    type: "prompt",
    title: "Creative Prompt",
    copy: "Paint a cyber-cat DJing on the moon while neon comets rain.",
    cta: "Sketch It",
  },
  {
    id: "prompt-2",
    type: "prompt",
    title: "Creative Prompt",
    copy: "Design a floating city made of holographic jelly crystals.",
    cta: "Visualize It",
  },
  {
    id: "wallpaper-1",
    type: "wallpaper",
    title: "Wallpaper Burst",
    copy: "Abstract plasma waves + cosmic sparks. Export for your lockscreen.",
    cta: "Export",
  },
  {
    id: "affirm-1",
    type: "affirmation",
    title: "Affirmation",
    copy: "You are a walking supernova. Your glow is unstoppable.",
    cta: "Repeat It",
  },
  {
    id: "minigame-1",
    type: "minigame",
    title: "Mini Game",
    copy: "Tap to pop the neon bubbles before they glow out.",
    cta: "Play",
  },
];
