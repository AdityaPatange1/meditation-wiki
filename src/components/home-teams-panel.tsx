import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";

export function HomeTeamsPanel() {
  return (
    <section
      aria-labelledby="teams-teaser-heading"
      className="flex min-h-[min(28rem,70vh)] flex-col rounded-xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40"
    >
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
        <Users className="h-4 w-4" aria-hidden />
        Meditation teams
      </p>
      <h2
        id="teams-teaser-heading"
        className="mt-3 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
      >
        Crews that keep language accountable to practice.
      </h2>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        Small groups align on cadence, lineage accents, and integration experiments.
        Each team page lists focus and rhythm so you can match language to practice
        culture—parallel to the glossary desk beside this panel.
      </p>
      <Link
        href="/teams"
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Browse teams
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </section>
  );
}
