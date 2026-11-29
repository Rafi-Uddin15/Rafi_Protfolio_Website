"use client";

import { useState } from "react";

const ITEMS = [
  "Leak-free evaluation",
  "Reproducible studies",
  "Negative results, reported",
  "Explainable models",
  "Computer vision",
  "Medical imaging",
  "Semi-supervised learning",
  "Hypothesis testing",
];

/** Slow keyword strip. Pauses on hover, on focus, with its button, and stays still under reduced motion. */
export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {t}
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-push-bar" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Research themes" className="group relative overflow-hidden border-y border-rule bg-sheet py-6">
      <div className={`marquee flex w-max ${paused ? "[animation-play-state:paused]" : ""}`}>
        {row(false)}
        {row(true)}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute right-3 top-1/2 min-h-11 min-w-11 -translate-y-1/2 rounded-full border border-rule bg-sheet px-3 text-xs font-medium text-muted transition-colors hover:text-ink"
      >
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> scrolling themes</span>
      </button>
    </section>
  );
}
