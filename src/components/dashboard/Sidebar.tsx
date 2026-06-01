"use client";

import { motion } from "framer-motion";

import {
  Home,
  BookOpen,
  BarChart3,
} from "lucide-react";

import { useState } from "react";

const items = [
  {
    name: "Home",
    icon: Home,
  },
  {
    name: "Courses",
    icon: BookOpen,
  },
  {
    name: "Analytics",
    icon: BarChart3,
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("Home");

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="
      sticky top-8
        hidden
        md:flex
        flex-col
        rounded-3xl
        border border-white/10
        bg-white/5
        p-4
        backdrop-blur-xl
      ">
        <h1 className="hidden lg:block text-2xl font-bold">
          Dashboard
        </h1>

        <nav className="mt-8 flex flex-col gap-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className="
                  relative flex items-center
                  gap-3 rounded-xl
                  px-4 py-3
                "
              >
                {active === item.name && (
                  <motion.div
                    layoutId="sidebar-highlight"
                    className="
                      absolute inset-0
                      rounded-xl
                      bg-white/10
                    "
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}

                <Icon className="relative z-10 h-5 w-5" />

                <span className="relative z-10 hidden lg:block">
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="
        fixed bottom-4 left-1/2
        z-50 flex
        -translate-x-1/2
        gap-3 rounded-2xl
        border border-white/10
        bg-black/70 p-3
        backdrop-blur-xl
        md:hidden
      ">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className="relative rounded-xl p-3"
            >
              {active === item.name && (
                <motion.div
                  layoutId="mobile-highlight"
                  className="
                    absolute inset-0
                    rounded-xl
                    bg-white/10
                  "
                />
              )}

              <Icon className="relative z-10 h-5 w-5" />
            </button>
          );
        })}
      </nav>
    </>
  );
}