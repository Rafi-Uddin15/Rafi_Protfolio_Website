import Link from "next/link";
import { person, work } from "@/data/portfolio";
import Reveal from "./motion/Reveal";

const paper = work.find((w) => w.slug === "drug-classification")!;
const doi = paper.links[0].href;

/** The peer-reviewed paper, set like a journal reference with its headline result beside it. */
export default function Publication() {
  return (
    <section id="publication" aria-labelledby="pub-title" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-push">Publication</p>
            <h2 id="pub-title" className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
              Interpretable Illness-Category Classification from Drug Attributes Using XGBoost with SHAP
              Explanations
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted">
              B. Hoque, <span className="font-semibold text-ink">R. Uddin</span>, K. Shams, M. M. Hossain, F. Tasnim,
              M. R. A. Rashid, R. ul Islam, M. S. H. Khan. <em>2025 International Conference on Quantum Photonics,
              Artificial Intelligence, and Networking (QPAIN)</em>, IEEE, July 2025.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={doi}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-cta px-6 font-medium text-white transition-[background-color,transform] duration-200 hover:bg-cta-deep active:scale-[0.97]"
              >
                Read on IEEE Xplore<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link
                href={`/work/${paper.slug}`}
                className="inline-flex min-h-12 items-center rounded-full border border-ink/20 px-6 font-medium transition-[border-color,transform] duration-200 hover:border-ink active:scale-[0.97]"
              >
                Summary
              </Link>
              <a
                href={person.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center px-2 font-medium text-pull underline-offset-4 hover:underline"
              >
                Google Scholar<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-6 self-end lg:grid-cols-1">
            {paper.results.slice(0, 2).map((r) => (
              <div key={r.label} className="border-l-2 border-push-bar pl-4">
                <dt className="sr-only">{r.label}</dt>
                <dd className="tabular font-display text-4xl font-semibold">{r.value}</dd>
                <dd className="mt-1 text-sm text-muted">{r.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
