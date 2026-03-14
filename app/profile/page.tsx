"use client";

import { motion } from "framer-motion";
import ProfilePanel from "../../components/sections/ProfilePanel";

export default function ProfilePage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="pb-10"
    >
      <ProfilePanel />
    </motion.main>
  );
}
