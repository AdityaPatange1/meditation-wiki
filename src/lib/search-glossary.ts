import type { GlossaryEntry } from "@/types/glossary";

export type GlossarySearchHit = {
  entry: GlossaryEntry;
  score: number;
};

function normalize(s: string): string {
  return s.trim().toLowerCase();
}

/**
 * Standard substring search with simple ranking: exact term match, prefix,
 * substring in term, then definition match.
 */
export function searchGlossary(
  query: string,
  entries: readonly GlossaryEntry[],
  limit = 12,
): GlossarySearchHit[] {
  const q = normalize(query);
  if (!q) return [];

  const hits: GlossarySearchHit[] = [];

  for (const entry of entries) {
    const term = normalize(entry.term);
    const def = normalize(entry.definition);
    const slug = normalize(entry.slug);
    const aliases = (entry.aliases ?? []).map(normalize).join(" ");

    let score = 0;
    if (term === q) score += 120;
    if (slug === q) score += 110;
    if (term.startsWith(q)) score += 80;
    if (term.includes(q)) score += 55;
    for (const part of term.split(/[^a-z0-9]+/)) {
      if (part && part.startsWith(q)) score += 25;
    }
    if (aliases.includes(q)) score += 45;
    if (def.includes(q)) score += 20;
    if (entry.term.toLowerCase().split(/\s+/).some((w) => w.startsWith(q))) {
      score += 15;
    }

    if (score > 0) {
      hits.push({ entry, score });
    }
  }

  hits.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.entry.term.localeCompare(b.entry.term, undefined, {
      sensitivity: "base",
    });
  });

  return hits.slice(0, limit);
}

export function recommendTerms(
  query: string,
  entries: readonly GlossaryEntry[],
  limit = 6,
): GlossaryEntry[] {
  return searchGlossary(query, entries, limit).map((h) => h.entry);
}
