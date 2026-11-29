import Link from "next/link";
import { person } from "@/data/portfolio";
import ScrollProgress from "./motion/ScrollProgress";

const links = [
  { href: "/#research", label: "Research", always: true },
  { href: "/#publication", label: "Publication", always: false },
  { href: "/#experience", label: "Experience", always: false },
  { href: "/#education", label: "Education", always: false },
  { href: "/#contact", label: "Contact", always: true },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight">
          Rafi Uddin
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`min-h-11 items-center rounded px-2 text-sm text-muted transition-colors hover:text-ink sm:px-3 ${
                l.always ? "inline-flex" : "hidden md:inline-flex"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={person.resumePdf}
            download
            className="ml-1 inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-push"
          >
            CV <span className="sr-only">(PDF download)</span>
            <span aria-hidden="true" className="text-paper/60">&nbsp;PDF</span>
          </a>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}
