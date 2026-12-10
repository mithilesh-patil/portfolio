"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];
const GREETINGS = ["Hello", "नमस्ते", "નમસ્તે", "नमस्कार", "Welcome"];
const WORDS = [
  { text: "Mithilesh", className: "text-white" },
  { text: "Patil.", className: "text-accent-500" },
];

// On exit the screen splits: the top half slides up, the bottom half slides down.
const halves = {
  top: { show: { y: 0 }, exit: { y: "-100%", transition: { duration: 0.9, ease: EASE } } },
  bottom: { show: { y: 0 }, exit: { y: "100%", transition: { duration: 0.9, ease: EASE } } },
};

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [g, setG] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setG((v) => Math.min(v + 1, GREETINGS.length - 1)), 380);
    const p = setInterval(() => setPct((v) => Math.min(v + Math.ceil(Math.random() * 4), 100)), 40);
    const t = setTimeout(onDone, 2200);
    return () => {
      clearInterval(id);
      clearInterval(p);
      clearTimeout(t);
    };
  }, [onDone]);

  let letter = 0;

  return (
    <motion.div
      className="fixed inset-0 z-[100]"
      initial="show"
      animate="show"
      exit="exit"
      // keeps the overlay mounted while the halves slide away
      variants={{ show: { opacity: 1 }, exit: { opacity: 1, transition: { duration: 0.9 } } }}
    >
      <motion.div variants={halves.top} className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <motion.div variants={halves.bottom} className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" />

      <motion.div
        variants={{ exit: { opacity: 0, scale: 0.96, transition: { duration: 0.35 } } }}
        className="absolute inset-0 flex flex-col items-center justify-center px-4"
      >
        <div className="absolute h-96 w-96 rounded-full bg-accent-500/[0.08] blur-[110px]" />

        {/* logo with a silver light sweeping across it, masked to the logo's shape */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[1136/774] h-14 md:h-20"
        >
          <img src="/logo.svg" alt="" className="h-full w-full" />
          <span
            className="absolute inset-0 overflow-hidden"
            style={{
              maskImage: "url(/logo.svg)",
              WebkitMaskImage: "url(/logo.svg)",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            }}
          >
            <motion.span
              initial={{ x: "-120%" }}
              animate={{ x: "220%" }}
              transition={{
                duration: 1.1,
                delay: 0.5,
                repeat: 1,
                repeatDelay: 0.2,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
          </span>
        </motion.div>

        {/* big name: each letter slides up out of its word's mask */}
        <h2
          aria-label="Mithilesh Patil"
          className="mt-6 flex flex-wrap justify-center gap-x-[0.25em] font-display text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl md:mt-8 md:text-8xl lg:text-9xl"
        >
          {WORDS.map((w) => (
            <span
              key={w.text}
              aria-hidden
              className={`flex overflow-hidden pb-[0.08em] ${w.className}`}
            >
              {w.text.split("").map((ch, k) => (
                <motion.span
                  key={k}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.25 + letter++ * 0.04,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>

        {/* greeting: Hello → नमस्ते → … → Welcome */}
        <div className="relative mt-3 flex h-10 items-center overflow-hidden md:mt-4 md:h-14">
          <motion.p
            key={g}
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="font-display text-2xl font-medium text-white/75 md:text-4xl"
          >
            {GREETINGS[g]}
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-4 text-center text-[11px] uppercase tracking-[0.4em] text-white/50 md:text-xs"
        >
          Frontend Developer · ReactJS
        </motion.p>

        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-accent-600 to-accent-400 transition-[width] duration-150 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="absolute bottom-6 right-6 font-display text-sm tabular-nums text-white/40">
          {pct}%
        </p>
      </motion.div>
    </motion.div>
  );
}
