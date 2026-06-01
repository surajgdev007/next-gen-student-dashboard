"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function BentoCard({ children, className }: Props) {
  return (
    <motion.article
      variants={{
        hidden: {
          opacity: 0,
          y: 30,
        },
        show: {
          opacity: 1,
          y: 0,
        },
      }}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className={`
        group relative overflow-hidden
        rounded-3xl
        border border-white/10
        bg-white/[0.03]
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-cyan-400/40
          hover:shadow-[0_0_40px_rgba(34,211,238,0.12)]
        ${className}
      `}
    >
      {/* Glow Effect */}
      <div
        className="
        absolute inset-0
        opacity-0
        transition-opacity
        duration-500
        group-hover:opacity-100
      "
      >
        <div
          className="
          absolute -inset-[1px]
          rounded-3xl
          bg-gradient-to-br
          from-purple-500/20
          via-transparent
          to-cyan-500/20
        "
        />
      </div>

      {/* Grain Texture */}
      <div
        className="
          pointer-events-none
          absolute inset-0 opacity-[0.04]
        "
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
