"use client";

import { motion } from "framer-motion";
import BentoCard from "./BentoCard";

export default function OverviewCard() {
  return (
    <BentoCard className="min-h-[260px] bg-gradient-to-br from-cyan-500/5 to-purple-500/10">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-white/60">
            Weekly Progress
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            78%
          </h2>

          <p className="mt-3 text-sm text-emerald-400">
            +12% from last week
          </p>
        </div>

        <div className="
          flex h-16 w-16
          items-center justify-center
          rounded-2xl
          bg-cyan-500/10
          text-3xl
        ">
          🚀
        </div>

      </div>

      <div className="mt-10">

        <div className="flex justify-between text-sm text-white/60">
          <span>Learning Goal</span>
          <span>78/100</span>
        </div>

        <div className="
          mt-3 h-4 overflow-hidden
          rounded-full bg-white/10
        ">
          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: "78%",
            }}
            transition={{
              duration: 1.2,
            }}
            className="
              h-full rounded-full
              bg-gradient-to-r
              from-purple-500
              to-cyan-400
            "
          />
        </div>

      </div>

      <div className="
        mt-10 grid grid-cols-3 gap-4
      ">
        {[
          "UI Design",
          "React",
          "Animations",
        ].map((skill) => (
          <div
            key={skill}
            className="
              rounded-xl
              border border-white/10
              bg-white/5
              p-3 text-center
              text-sm
            "
          >
            {skill}
          </div>
        ))}
      </div>

    </BentoCard>
  );
}