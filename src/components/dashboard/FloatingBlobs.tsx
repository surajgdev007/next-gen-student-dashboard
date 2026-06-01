"use client";

import { motion } from "framer-motion";

export default function FloatingBlobs() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          fixed
          left-[-100px]
          top-[-100px]
          h-[300px]
          w-[300px]
          rounded-full
          bg-purple-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          fixed
          bottom-[-100px]
          right-[-100px]
          h-[350px]
          w-[350px]
          rounded-full
          bg-cyan-500/20
          blur-[140px]
        "
      />
    </>
  );
}