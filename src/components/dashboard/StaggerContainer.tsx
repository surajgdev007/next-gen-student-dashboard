"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function StaggerContainer({
  children,
}: Props) {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.section>
  );
}