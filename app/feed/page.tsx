"use client";

import { motion } from "framer-motion";
import VibeFeed from "../../components/sections/VibeFeed";

export default function FeedPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="pb-10"
    >
      <VibeFeed />
    </motion.main>
  );
}
