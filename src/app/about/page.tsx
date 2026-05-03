import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Founder note for Meditation Wiki and the Meditator archetype.",
};

export default function AboutPage() {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          Founder
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Meditator
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          This wiki is founded by the{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            Global Meditator
          </span>
          — the singular, unified source of meditation in personified form: not a
          celebrity teacher, but the living continuity of attention training that
          moves through every sincere sit, every whispered instruction, every
          careful glossary line.
        </p>
      </header>

      <section
        aria-labelledby="meditator-story"
        className="space-y-4 text-base leading-relaxed text-zinc-800 dark:text-zinc-200"
      >
        <h2 id="meditator-story" className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          The God of Meditation, told gently
        </h2>
        <p>
          In mythic language, the founder is also named the{" "}
          <strong>God of Meditation</strong>: not a claim of ownership over your
          experience, but a poetic honorific for the shared vow to keep language
          honest. When definitions here stay close to practice, they serve the same
          source—clarity without theatrics.
        </p>
        <p>
          The wiki keeps terms monochrome so the words do not compete with your
          mind’s own contrasts. Starsec, the agent on the home desk, is written to
          defer to these bundled definitions first: she is a librarian with voice,
          not a replacement for your lineage or your direct seeing.
        </p>
      </section>

      <section aria-labelledby="ethos-heading" className="space-y-3">
        <h2 id="ethos-heading" className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          Editorial ethos
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-zinc-700 dark:text-zinc-300">
          <li>Definitions ship with the site so readers are never stranded.</li>
          <li>Search stays explainable: string techniques you can reason about.</li>
          <li>Accessibility and ARIA are treated as part of the meditation vow.</li>
        </ul>
      </section>

      <p>
        <Link
          href="/glossary"
          className="font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
        >
          Enter the glossary
        </Link>
      </p>
    </article>
  );
}
