export type FeedItem = {
  id: string;
  title: string;
  user: string;
  gradient: string;
  vibe: string;
};

export const feedItems: FeedItem[] = Array.from({ length: 24 }).map(
  (_, index) => ({
    id: `burst-${index + 1}`,
    title: `Neon Burst #${index + 1}`,
    user: ["@sparkbyte", "@glowfox", "@pixelpulse", "@nova"][index % 4],
    vibe: ["Hyper Happy", "Neon Chill", "Electric Energy", "Cosmic Moody"][
      index % 4
    ],
    gradient: [
      "from-[#FF2E63] via-[#D600F9] to-[#00FFF5]",
      "from-[#00FFF5] via-[#A020F0] to-[#FFEA00]",
      "from-[#FFEA00] via-[#FF2E63] to-[#D600F9]",
      "from-[#A020F0] via-[#00FFF5] to-[#FF2E63]",
    ][index % 4],
  })
);
