"use client";

import { motion } from "framer-motion";
import BentoCard from "./BentoCard";

const bars = [
  40, 60, 35, 80, 55,
  75, 45, 90, 60, 50,
  70, 30, 85, 65, 45,
  95, 55, 70, 50, 80,
];

export default function ActivityCard() {
  return (
    <BentoCard>
      <h3 className="text-xl font-semibold">
        Weekly Activity
      </h3>

      <div className="mt-8 flex h-48 items-end gap-2">
        {bars.map((height, i) => (
          <motion.div
            key={i}
            initial={{
              height: 0,
            }}
            animate={{
              height: `${height}%`,
            }}
            transition={{
              delay: i * 0.03,
              duration: 0.5,
            }}
            className="
              w-full rounded-t-full
              bg-gradient-to-t
              from-purple-500
              to-cyan-400
              opacity-80
            "
          />
        ))}
      </div>
    </BentoCard>
  );
}