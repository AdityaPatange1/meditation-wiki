import type { Metadata } from "next";
import { Suspense } from "react";
import { GlossaryIndex } from "@/components/glossary-index";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Alphabetical meditation glossary bundled for offline reading.",
};

export default function GlossaryPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-48 animate-pulse rounded-md bg-zinc-100 dark:bg-zinc-900" />
          <div className="h-4 w-full max-w-xl animate-pulse rounded-md bg-zinc-100 dark:bg-zinc-900" />
          <div className="h-64 w-full animate-pulse rounded-md bg-zinc-100 dark:bg-zinc-900" />
        </div>
      }
    >
      <GlossaryIndex />
    </Suspense>
  );
}
