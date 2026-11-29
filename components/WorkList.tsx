import Link from "next/link";
import { work } from "@/data/portfolio";
import ResultBars from "./ResultBars";
import Reveal from "./motion/Reveal";

/** Numbered project index: question, answer, and the result itself as a chart. */
export default function WorkList() {
  return (
    <section id="research" aria-labelledby="research-title" className="bg-sheet">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-push">Research</p>
            <h2 id="research-title" className="mt-3 text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
              Six studies, built to hold up
            </h2>
            <p className="mt-4 text-lg text-muted">
              Each study asks one sharp question of a public dataset and answers it with leakage-proof evaluation.
              Three of the findings challenge widely repeated claims.
            </p>
          </div>
          <p className="tabular font-display text-7xl font-semibold leading-none text-rule sm:text-8xl" aria-hidden="true">
            {String(work.length).padStart(2, "0")}
          </p>
        </Reveal>

        <ol className="border-t border-rule">
          {work.map((w, i) => (
            <li key={w.slug} className="border-b border-rule">
              <Reveal delay={0.05}>
                <Link
                  href={`/work/${w.slug}`}
                  className="group grid gap-8 py-10 transition-colors duration-300 hover:bg-paper/60 md:grid-cols-[4rem_minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:px-4"
                >
                  <span className="tabular font-mono text-sm text-muted transition-colors group-hover:text-push">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm text-muted">
                      {w.kind}, {w.year}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-300 group-hover:decoration-push sm:text-3xl">
                      {w.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-muted">
                      <span className="font-medium text-ink">Q.</span> {w.question}
                    </p>
                    <p className="mt-2 max-w-xl">
                      <span className="font-medium text-push">A.</span> {w.answer}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pull">
                      Read the study
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </div>
                  <div className="rounded-2xl border border-rule bg-sheet p-5 transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_32px_-16px_rgba(15,27,45,0.25)]">
                    <ResultBars chart={w.chart} />
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
