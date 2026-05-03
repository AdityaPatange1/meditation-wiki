import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      className="border-t border-zinc-200 bg-zinc-50 py-10 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
      role="contentinfo"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="max-w-md space-y-2">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">
            Meditation Wiki
          </p>
          <p>
            A monochrome reference desk for shared practice language. Definitions
            ship with the site bundle for offline-first reading.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-2">
            <li>
              <Link className="underline-offset-4 hover:underline" href="/glossary">
                Glossary
              </Link>
            </li>
            <li>
              <Link className="underline-offset-4 hover:underline" href="/teams">
                Teams
              </Link>
            </li>
            <li>
              <Link className="underline-offset-4 hover:underline" href="/about">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
