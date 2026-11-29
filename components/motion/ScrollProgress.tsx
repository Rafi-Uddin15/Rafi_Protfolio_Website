"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin magenta line under the header showing how far down the page the reader is. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-push-bar"
      style={{ scaleX }}
    />
  );
}
