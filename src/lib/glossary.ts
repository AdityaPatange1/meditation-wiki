import type { GlossaryEntry } from "@/types/glossary";
import glossaryJson from "@/data/glossary.json";

const glossary = glossaryJson as GlossaryEntry[];

const bySlug = new Map<string, GlossaryEntry>();
for (const e of glossary) {
  bySlug.set(e.slug, e);
}

export function getGlossary(): readonly GlossaryEntry[] {
  return glossary;
}

export function getGlossaryEntryBySlug(slug: string): GlossaryEntry | undefined {
  return bySlug.get(slug);
}

export function getGlossaryCount(): number {
  return glossary.length;
}
