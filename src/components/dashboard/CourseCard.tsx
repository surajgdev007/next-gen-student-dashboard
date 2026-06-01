"use client";

import { motion } from "framer-motion";

import {
  Code2,
  Globe,
  Database,
  Sparkles,
} from "lucide-react";

import BentoCard from "./BentoCard";

const icons: any = {
  Code2,
  Globe,
  Database,
  Sparkles,
};

interface Props {
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: Props) {
  const Icon = icons[icon_name] || Code2;

  return (
    <BentoCard>
      <div className="flex items-center justify-between">
        <Icon className="h-8 w-8 text-purple-300" />

        <span className="text-sm text-white/60">
          {progress}%
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold">
        {title}
      </h3>

      <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${progress}%`,
          }}
          transition={{
            duration: 1,
          }}
          className="h-full rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
        />
      </div>
    </BentoCard>
  );
}