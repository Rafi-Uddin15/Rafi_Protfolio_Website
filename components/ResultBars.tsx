"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ResultChart } from "@/data/portfolio";

const TONE = {
  push: "var(--color-push-bar)",
  pull: "var(--color-pull-bar)",
  muted: "var(--color-rule-strong)",
} as const;

function fmt(v: number, format: ResultChart["format"]) {
  if (format === "percent") return `${(v * 100).toFixed(v > 0.99 ? 2 : 1)}%`;
  return String(Number(v.toFixed(3)));
}

/** A project's headline result as horizontal bars that grow from the axis when scrolled into view. */
export default function ResultBars({ chart, size = "md" }: { chart: ResultChart; size?: "md" | "lg" }) {
  const reduce = useReducedMotion();
  const pct = (v: number) => ((v - chart.min) / (chart.max - chart.min)) * 100;
  return (
    <figure>
      <figcaption className="mb-4 text-xs leading-snug text-muted">{chart.caption}</figcaption>
      <ul className={size === "lg" ? "space-y-5" : "space-y-3.5"}>
        {chart.bars.map((b, i) => (
          <li key={b.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className={b.tone === "muted" ? "text-muted" : "font-medium"}>{b.label}</span>
              <span className="tabular font-mono text-xs">{fmt(b.value, chart.format)}</span>
            </div>
            <div aria-hidden="true" className={`relative overflow-hidden rounded-full bg-paper ${size === "lg" ? "h-3" : "h-2"}`}>
              <motion.div
                className="absolute inset-y-0 left-0 origin-left rounded-full"
                style={{ width: `${Math.max(pct(b.value), 1)}%`, background: TONE[b.tone] }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
