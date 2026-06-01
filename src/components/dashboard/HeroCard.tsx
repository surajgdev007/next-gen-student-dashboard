"use client";

import { motion } from "framer-motion";
import BentoCard from "./BentoCard";

export default function HeroCard() {
  return (
    <BentoCard className="min-h-[260px] bg-gradient-to-br from-purple-500/20 to-cyan-500/10">

      <motion.h2
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.2,
        }}
        className="text-4xl font-bold"
      >
        Welcome back, Suraj 👋
      </motion.h2>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.4,
        }}
        className="mt-6 flex items-center gap-4"
      >
        <div className="
          flex h-14 w-14
          items-center justify-center
          rounded-2xl
          bg-orange-500/20
          text-2xl
        ">
          🔥
        </div>

        <div>
          <p className="text-3xl font-bold">
            12 Day Streak
          </p>

          <p className="text-white/60">
            Keep learning every day
          </p>
        </div>
      </motion.div>
    </BentoCard>
  );
}