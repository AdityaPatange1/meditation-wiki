import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        Page not found
      </h1>
      <p className="max-w-xl text-zinc-700 dark:text-zinc-300">
        That route is not in this wiki bundle. Return to the glossary or the home
        desk to continue.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Home
        </Link>
        <Link
          href="/glossary"
          className="inline-flex items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          Glossary
        </Link>
      </div>
    </div>
  );
}
