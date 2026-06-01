"use client";

import { motion } from "framer-motion";
import BentoCard from "./BentoCard";

const stats = [
  {
    label: "Courses",
    value: "12",
  },
  {
    label: "Hours",
    value: "184",
  },
  {
    label: "Certificates",
    value: "7",
  },
];

export default function StatsCard() {
  return (
    <BentoCard className="mt-8 mb-8">
      <h3 className="text-xl font-semibold">Learning Stats</h3>

      <div className="mt-8 grid-cols-1 gap-4 md:grid-cols-3 lg:max-w-5xl">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: i * 0.1,
            }}
            className="
            rounded-2xl
            border border-white/10
            bg-white/5
            p-4
            text-center
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-cyan-400/30
            hover:bg-white/10
            "
          >
            <p className="text-3xl font-bold">{stat.value}</p>

            <p className="mt-2 text-sm text-white/60">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </BentoCard>
  );
}
