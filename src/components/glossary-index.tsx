"use client";

import type { GlossaryEntry } from "@/types/glossary";
import glossaryJson from "@/data/glossary.json";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { searchGlossary } from "@/lib/search-glossary";

const glossary = glossaryJson as GlossaryEntry[];

function firstLetter(term: string): string {
  const ch = term.trim().charAt(0);
  if (!ch) return "#";
  const up = ch.toLocaleUpperCase();
  return /[A-Z]/i.test(up) ? up : "#";
}

export function GlossaryIndex() {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim();

  const filtered = useMemo(() => {
    if (!q) return glossary;
    return searchGlossary(q, glossary, 505).map((h) => h.entry);
  }, [q]);

  const grouped = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>();
    for (const entry of filtered) {
      const letter = firstLetter(entry.term);
      const bucket = map.get(letter) ?? [];
      bucket.push(entry);
      map.set(letter, bucket);
    }
    for (const [, arr] of map) {
      arr.sort((a, b) =>
        a.term.localeCompare(b.term, undefined, { sensitivity: "base" }),
      );
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const letters = grouped.map(([letter]) => letter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Glossary
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {q
              ? `Showing ${filtered.length} match${filtered.length === 1 ? "" : "es"} for “${q}”.`
              : `Alphabetical index of ${glossary.length} bundled terms.`}
          </p>
        </div>
      </div>

      {letters.length ? (
        <nav aria-label="Alphabet index" className="flex flex-wrap gap-2">
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-zinc-300 bg-white px-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              {letter}
            </a>
          ))}
        </nav>
      ) : null}

      {grouped.length === 0 ? (
        <p className="rounded-md border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
          No glossary entries matched that query. Clear the search field or try
          a shorter substring.
        </p>
      ) : (
        <div className="space-y-10">
          {grouped.map(([letter, entries]) => (
            <section
              key={letter}
              id={`letter-${letter}`}
              aria-labelledby={`heading-${letter}`}
              className="scroll-mt-28"
            >
              <h2
                id={`heading-${letter}`}
                className="border-b border-zinc-200 pb-2 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
              >
                {letter}
              </h2>
              <ul className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
                {entries.map((e) => (
                  <li key={e.slug} className="py-4">
                    <article aria-labelledby={`term-${e.slug}`}>
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3
                            id={`term-${e.slug}`}
                            className="text-base font-semibold text-zinc-950 dark:text-zinc-50"
                          >
                            <Link
                              className="underline-offset-4 hover:underline"
                              href={`/glossary/${e.slug}`}
                            >
                              {e.term}
                            </Link>
                          </h3>
                          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                            {e.definition}
                          </p>
                        </div>
                        <Link
                          href={`/glossary/${e.slug}`}
                          className="shrink-0 text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
                          aria-label={`Open dedicated page for ${e.term}`}
                        >
                          Page
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
