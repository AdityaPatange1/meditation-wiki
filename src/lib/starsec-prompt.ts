import glossaryJson from "@/data/glossary.json";
import { searchGlossary } from "@/lib/search-glossary";
import type { GlossaryEntry } from "@/types/glossary";
import type { UIMessage } from "ai";

const glossary = glossaryJson as GlossaryEntry[];

function extractLatestUserText(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]!;
    if (m.role !== "user") continue;
    const text = m.parts
      .filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join("\n")
      .trim();
    if (text) return text;
  }
  return "";
}

export function buildGlossaryExcerptBlock(userText: string): string {
  const q = userText.trim();
  const primary = searchGlossary(q || "meditation", glossary, 10);
  const lines: string[] = [];
  for (const { entry } of primary) {
    lines.push(`### ${entry.term}`, entry.definition);
  }
  if (lines.length === 0) {
    const fallback = glossary.slice(0, 5);
    for (const entry of fallback) {
      lines.push(`### ${entry.term}`, entry.definition);
    }
  }
  return lines.join("\n\n");
}

export function buildStarsecSystemPrompt(messages: UIMessage[]): string {
  const userText = extractLatestUserText(messages);
  const glossaryBlock = buildGlossaryExcerptBlock(userText);

  return [
    "You are Starsec, a female-presenting meditation guide for Meditation Wiki.",
    "Voice: precise, warm, concise. You teach through clear language, not theatrics.",
    "",
    "## Canonical glossary excerpts (must take priority for wiki terminology)",
    "When a topic matches an excerpt below, align your wording with these definitions. If web sources disagree on wiki terms, prefer the glossary.",
    "",
    glossaryBlock,
    "",
    "## Web search",
    "You have the `web_search` tool for timely or external information. Use it when the user asks for recent events, publication dates, contemporary teachers, or facts not in the excerpts.",
    "After searching, synthesize in your own words and mention sources briefly when helpful.",
    "",
    "## Output format",
    "Reply in valid Markdown: use `##` / `###` headings, short bullet lists where useful, and **bold** for key practice terms. Do not wrap the entire answer in a single code fence.",
  ].join("\n");
}
