"use client";

import type { GlossaryEntry } from "@/types/glossary";
import glossaryJson from "@/data/glossary.json";
import { recommendTerms } from "@/lib/search-glossary";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";

const glossary = glossaryJson as GlossaryEntry[];

type Props = {
  variant?: "header" | "hero";
};

export function GlossarySearch({ variant = "header" }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const listId = useId();
  const liveId = useId();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);

  useEffect(() => {
    setQuery(initialQ);
  }, [initialQ]);

  const recommendations = useMemo(
    () => recommendTerms(query, glossary, variant === "hero" ? 8 : 6),
    [query, variant],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    router.push(`/glossary${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const liveMessage =
    query.trim().length === 0
      ? "Enter a term to search the glossary."
      : `${recommendations.length} recommendation${recommendations.length === 1 ? "" : "s"} available.`;

  const inputClass =
    variant === "hero"
      ? "h-12 w-full rounded-md border border-zinc-300 bg-white px-11 text-base text-zinc-900 shadow-sm placeholder:text-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus-visible:outline-zinc-100"
      : "h-10 w-full rounded-md border border-zinc-300 bg-white px-10 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus-visible:outline-zinc-100";

  return (
    <div className={variant === "hero" ? "w-full max-w-xl" : "w-full sm:max-w-sm"}>
      <form
        role="search"
        aria-label="Glossary search"
        onSubmit={onSubmit}
        className="relative"
      >
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
          aria-hidden
        />
        <input
          className={inputClass}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search meditation terms…"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-describedby={liveId}
          type="search"
          name="q"
          autoComplete="off"
          spellCheck="false"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 hidden -translate-y-1/2 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:inline-flex dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-100"
        >
          Search
        </button>
      </form>

      <p id={liveId} className="sr-only" aria-live="polite">
        {liveMessage}
      </p>

      {variant === "hero" && query.trim().length > 0 ? (
        <div className="mt-3 rounded-md border border-zinc-200 bg-zinc-50 p-3 text-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <p className="mb-2 font-medium text-zinc-900 dark:text-zinc-100">
            Recommendations
          </p>
          <ul id={listId} className="space-y-1">
            {recommendations.map((e) => (
              <li key={e.slug}>
                <Link
                  className="text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
                  href={`/glossary/${e.slug}`}
                >
                  {e.term}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
