"use client";

import { motion } from "framer-motion";
import MoodSelector from "../components/sections/MoodSelector";

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center gap-10 pb-10"
    >
      <MoodSelector />
    </motion.main>
  );
}
