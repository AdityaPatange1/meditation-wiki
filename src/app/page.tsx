import type { Metadata } from "next";
import { Suspense } from "react";
import { GlossarySearch } from "@/components/glossary-search";
import { HomeTeamsPanel } from "@/components/home-teams-panel";
import { StarsecChat } from "@/components/starsec-chat";
import { getGlossaryCount } from "@/lib/glossary";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  const count = getGlossaryCount();

  return (
    <div className="space-y-12">
      <header className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          Bundled glossary · monochrome desk
        </p>
        <div className="space-y-4">
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
            A wiki for shared meditation language.
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            {count} standard terms ship with the deployment, load with the first
            render, and stay available offline in the browser bundle. Search uses
            plain string matching with ranked recommendations.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Suspense
            fallback={
              <div className="h-12 w-full max-w-xl animate-pulse rounded-md bg-zinc-100 dark:bg-zinc-900" />
            }
          >
            <GlossarySearch variant="hero" />
          </Suspense>
          <Link
            href="/glossary"
            className="inline-flex items-center justify-center gap-2 self-start rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100 sm:self-center"
          >
            Open full glossary
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </header>

      <section
        aria-label="Starsec chat and meditation teams"
        className="grid min-w-0 grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8"
      >
        <div className="min-w-0">
          <StarsecChat />
        </div>
        <div className="min-w-0">
          <HomeTeamsPanel />
        </div>
      </section>
    </div>
  );
}
