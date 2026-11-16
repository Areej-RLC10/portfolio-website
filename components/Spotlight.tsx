"use client";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

export default function Spotlight({ children }: { children: ReactNode }) {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  const background = useMotionTemplate`radial-gradient(450px circle at ${x}px ${y}px, rgba(255,122,61,0.09), transparent 70%)`;

  return (
    <div onMouseMove={onMove} className="relative">
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background }} />
      <div className="relative">{children}</div>
    </div>
  );
}