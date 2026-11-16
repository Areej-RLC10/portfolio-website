"use client";
import { motion } from "motion/react";

export default function RevealText({
  text,
  className = "",
  delay = 0,
  mutedLast = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
  mutedLast?: number;
}) {
  const words = text.split(" ");
  return (
    <h1 className={className} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className={`-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom ${
            i >= words.length - mutedLast ? "italic text-mute" : ""
          }`}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </h1>
  );
}