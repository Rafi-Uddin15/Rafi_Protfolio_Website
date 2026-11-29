"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Display heading whose words slide up from behind a mask, one after another.
 * The full text stays in the accessible name; the animated spans are presentational.
 */
export default function LineReveal({
  text,
  as: Tag = "h1",
  id,
  className,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag id={id} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, delay: delay + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
