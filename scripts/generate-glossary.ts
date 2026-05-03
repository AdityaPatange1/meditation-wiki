/**
 * Build `src/data/glossary.json` from `scripts/glossary-seeds.ts` plus the pools
 * in a JSON config file.
 *
 * Usage:
 *   npm run generate:glossary
 *   npm run generate:glossary -- ./scripts/glossary-definition-config.json
 *   tsx scripts/generate-glossary.ts /absolute/path/to/config.json
 */
import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CORE_MEDITATION_TERMS } from "./glossary-seeds";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = join(__dirname, "..");

export type GlossaryJsonEntry = {
  id: string;
  term: string;
  slug: string;
  definition: string;
  category?: string;
  aliases?: string[];
};

type GeneratorConfig = {
  version: number;
  targetCount: number;
  outputPath: string;
  mergeExisting?: boolean;
  definitionTemplates: string[];
  gistFragments: string[];
  qualifiers: string[];
  compoundPrefixes: string[];
  compoundSuffixes: string[];
};

function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stableHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick<T>(arr: readonly T[], seed: string, salt: string): T {
  const idx = stableHash(`${seed}:${salt}`) % arr.length;
  return arr[idx]!;
}

function buildDefinition(term: string, config: GeneratorConfig): string {
  const template = pick(config.definitionTemplates, term, "tpl");
  const gist = pick(config.gistFragments, term, "gist");
  return template.replaceAll("{term}", term).replaceAll("{gist}", gist);
}

function loadConfig(configPath: string): GeneratorConfig {
  const raw = readFileSync(configPath, "utf8");
  return JSON.parse(raw) as GeneratorConfig;
}

function collectTerms(config: GeneratorConfig): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();

  const add = (t: string) => {
    const term = t.trim();
    if (!term) return;
    const key = slugify(term);
    if (seen.has(key)) return;
    seen.add(key);
    ordered.push(term);
  };

  for (const t of CORE_MEDITATION_TERMS) add(t);

  outer: for (const p of config.compoundPrefixes) {
    for (const s of config.compoundSuffixes) {
      add(`${p} ${s}`);
      if (ordered.length >= config.targetCount) break outer;
    }
  }

  if (ordered.length < config.targetCount) {
    for (const base of CORE_MEDITATION_TERMS) {
      for (const q of config.qualifiers) {
        add(`${base} (${q})`);
        if (ordered.length >= config.targetCount) return ordered;
      }
    }
  }

  let i = 0;
  while (ordered.length < config.targetCount) {
    const p = config.compoundPrefixes[i % config.compoundPrefixes.length]!;
    const s =
      config.compoundSuffixes[
        Math.floor(i / config.compoundPrefixes.length) %
          config.compoundSuffixes.length
      ]!;
    const q = config.qualifiers[i % config.qualifiers.length]!;
    add(`${p} ${s} — ${q}`);
    i++;
    if (i > 200000) {
      throw new Error("Unable to reach targetCount with current config pools.");
    }
  }

  return ordered.slice(0, config.targetCount);
}

function loadExisting(pathAbs: string): Map<string, GlossaryJsonEntry> {
  if (!existsSync(pathAbs)) return new Map();
  const raw = readFileSync(pathAbs, "utf8");
  const parsed = JSON.parse(raw) as GlossaryJsonEntry[];
  const map = new Map<string, GlossaryJsonEntry>();
  for (const e of parsed) {
    map.set(e.slug, e);
  }
  return map;
}

function main() {
  const argConfig = process.argv[2];
  const configPath = resolve(
    argConfig ? (argConfig.startsWith("/") ? argConfig : join(process.cwd(), argConfig)) : join(__dirname, "glossary-definition-config.json"),
  );

  const config = loadConfig(configPath);
  const outAbs = resolve(repoRoot, config.outputPath);
  mkdirSync(dirname(outAbs), { recursive: true });
  const existing =
    config.mergeExisting === false ? new Map() : loadExisting(outAbs);

  const terms = collectTerms(config);
  if (terms.length !== config.targetCount) {
    throw new Error(
      `Expected ${config.targetCount} unique terms, got ${terms.length}. Expand seed pools.`,
    );
  }

  const next: GlossaryJsonEntry[] = terms.map((term, idx) => {
    const slug = slugify(term);
    const prior = existing.get(slug);
    if (prior && prior.term === term) {
      return prior;
    }
    const id = slug || `entry-${idx}`;
    return {
      id,
      term,
      slug,
      definition: buildDefinition(term, config),
    };
  });

  next.sort((a, b) => a.term.localeCompare(b.term, undefined, { sensitivity: "base" }));

  writeFileSync(outAbs, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  console.log(`Wrote ${next.length} entries to ${outAbs}`);
}

main();
