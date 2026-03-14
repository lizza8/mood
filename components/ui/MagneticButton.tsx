"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ButtonHTMLAttributes, MouseEvent } from "react";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function MagneticButton({
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 16 });
  const springY = useSpring(y, { stiffness: 240, damping: 16 });

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.25);
    y.set(offsetY * 0.25);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      className={`relative rounded-full border border-white/20 bg-black/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-neonPink transition ${className ?? ""}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
