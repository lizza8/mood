"use client";

import { motion } from "framer-motion";
import BurstGenerator from "../../components/sections/BurstGenerator";

export default function BurstPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="pb-10"
    >
      <BurstGenerator />
    </motion.main>
  );
}
