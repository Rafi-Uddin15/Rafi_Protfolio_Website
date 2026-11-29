import Image from "next/image";
import { person } from "@/data/portfolio";
import ExplainChart from "./ExplainChart";
import LineReveal from "./motion/LineReveal";
import Reveal from "./motion/Reveal";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-20">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Reveal className="mb-8 flex items-center gap-3">
            <Image
              src={person.portrait}
              alt="Portrait of Rafi Uddin"
              width={56}
              height={56}
              priority
              className="h-14 w-14 rounded-full object-cover"
            />
            <div className="text-sm leading-tight">
              <p className="font-medium">{person.name}</p>
              <p className="text-muted">
                {person.role}, {person.location}
              </p>
            </div>
          </Reveal>

          <LineReveal
            id="hero-title"
            text="I test whether machine-learning results hold up, and report what I find."
            className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl"
            delay={0.15}
          />

          <Reveal delay={0.55}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{person.summary}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="inline-flex min-h-12 items-center rounded-full bg-push px-6 font-medium text-white transition-[background-color,transform] duration-200 hover:bg-ink active:scale-[0.97]"
              >
                See the research
              </a>
              <a
                href={person.resumePdf}
                download
                className="inline-flex min-h-12 items-center rounded-full border border-ink/20 px-6 font-medium transition-[border-color,transform] duration-200 hover:border-ink active:scale-[0.97]"
              >
                Download CV (PDF)
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{person.availability}</p>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <ExplainChart />
        </Reveal>
      </div>
    </section>
  );
}
