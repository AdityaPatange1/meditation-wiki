import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGlossary, getGlossaryEntryBySlug } from "@/lib/glossary";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getGlossary().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getGlossaryEntryBySlug(slug);
  if (!entry) return { title: "Not found" };
  return {
    title: entry.term,
    description: entry.definition.slice(0, 155),
  };
}

export default async function GlossaryEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getGlossaryEntryBySlug(slug);
  if (!entry) notFound();

  return (
    <article className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-600 dark:text-zinc-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link className="underline-offset-4 hover:underline" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link className="underline-offset-4 hover:underline" href="/glossary">
              Glossary
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-zinc-900 dark:text-zinc-100" aria-current="page">
            {entry.term}
          </li>
        </ol>
      </nav>

      <header className="space-y-4 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {entry.term}
        </h1>
        <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          Canonical bundled definition
        </p>
      </header>

      <section aria-labelledby="definition-heading">
        <h2 id="definition-heading" className="sr-only">
          Definition
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
          {entry.definition}
        </p>
      </section>

      <footer className="flex flex-wrap gap-3">
        <Link
          href="/glossary"
          className="inline-flex items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          Back to glossary
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Ask Starsec on the home desk
        </Link>
      </footer>
    </article>
  );
}
