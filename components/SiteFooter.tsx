import { person } from "@/data/portfolio";

export default function SiteFooter() {
  return (
    <footer className="border-t border-on-night/10 bg-night text-on-night/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {person.name}, {person.location}. Every project number links to its repository or paper.
        </p>
        <p className="flex gap-5">
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-on-night">LinkedIn</a>
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="hover:text-on-night">GitHub</a>
          <a href={person.resumePdf} download className="hover:text-on-night">CV (PDF)</a>
        </p>
      </div>
    </footer>
  );
}
