import type { Metadata } from "next";
import teamsJson from "@/data/teams.json";
import { Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Teams",
  description: "Meditation teams aligned on cadence, focus, and integration.",
};

type Team = {
  id: string;
  name: string;
  focus: string;
  cadence: string;
};

const teams = teamsJson as Team[];

export default function TeamsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          <Users className="h-4 w-4" aria-hidden />
          Meditation teams
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Crews that keep language accountable to practice.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          Teams are lightweight communities of practice named here for the wiki.
          Each entry records focus and cadence so you can match your training
          season to a working group.
        </p>
      </header>

      <ul className="grid gap-4 md:grid-cols-2">
        {teams.map((team) => (
          <li key={team.id}>
            <article
              className="h-full rounded-xl border border-zinc-200 bg-zinc-50 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40"
              aria-labelledby={`team-${team.id}`}
            >
              <h2
                id={`team-${team.id}`}
                className="text-lg font-semibold text-zinc-950 dark:text-zinc-50"
              >
                {team.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {team.focus}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Cadence
              </p>
              <p className="text-sm text-zinc-800 dark:text-zinc-200">{team.cadence}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
