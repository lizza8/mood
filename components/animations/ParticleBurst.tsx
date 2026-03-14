"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type ParticleBurstProps = {
  color?: string;
  count?: number;
};

export default function ParticleBurst({
  color = "#FF2E63",
  count = 18,
}: ParticleBurstProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, index) => ({
        id: index,
        x: (Math.random() - 0.5) * 240,
        y: (Math.random() - 0.5) * 240,
        scale: 0.6 + Math.random() * 0.8,
        delay: Math.random() * 0.2,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute h-2 w-2 rounded-full blur-[1px]"
          style={{ backgroundColor: color }}
          initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.4, particle.scale, 0.2],
            x: particle.x,
            y: particle.y,
          }}
          transition={{
            duration: 1,
            delay: particle.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
