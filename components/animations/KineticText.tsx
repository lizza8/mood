"use client";

import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion/variants";

type KineticTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
};

export default function KineticText({
  text,
  className,
  as = "h1",
}: KineticTextProps) {
  const Tag = motion[as as "h1"];
  const letters = text.split("");

  return (
    <Tag
      className={className}
      variants={{
        show: {
          transition: { staggerChildren: 0.045 },
        },
      }}
      initial="hidden"
      animate="show"
    >
      {letters.map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          variants={fadeUp}
          className="inline-block"
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </Tag>
  );
}
