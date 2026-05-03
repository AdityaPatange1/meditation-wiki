import Link from "next/link";
import { Suspense } from "react";
import { BookOpen, Users } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { GlossarySearch } from "@/components/glossary-search";

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/90"
      role="banner"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 sm:justify-start">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-semibold tracking-tight text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-50 dark:focus-visible:outline-zinc-100"
            aria-label="Meditation Wiki home"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-300 bg-zinc-50 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
              aria-hidden
            >
              MW
            </span>
            <span className="leading-none">
              <span className="block text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Meditation
              </span>
              <span className="block text-base">Wiki</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Suspense
            fallback={
              <div
                className="h-10 w-full animate-pulse rounded-md bg-zinc-100 dark:bg-zinc-900 sm:max-w-sm"
                aria-hidden
              />
            }
          >
            <GlossarySearch variant="header" />
          </Suspense>
          <nav
            aria-label="Primary"
            className="flex items-center justify-between gap-2 sm:justify-end"
          >
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/glossary"
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm font-medium text-zinc-800 underline-offset-4 hover:bg-zinc-100 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100"
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                Glossary
              </Link>
              <Link
                href="/teams"
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm font-medium text-zinc-800 underline-offset-4 hover:bg-zinc-100 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100"
              >
                <Users className="h-4 w-4" aria-hidden />
                Teams
              </Link>
              <Link
                href="/about"
                className="rounded-md px-2 py-1.5 text-sm font-medium text-zinc-800 underline-offset-4 hover:bg-zinc-100 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100"
              >
                About
              </Link>
            </div>
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
