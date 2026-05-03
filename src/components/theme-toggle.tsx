"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type Scheme = "light" | "dark" | "system";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const active: Scheme =
    mounted && (theme === "light" || theme === "dark" || theme === "system")
      ? theme
      : "system";

  const cycle = () => {
    const order: Scheme[] = ["light", "dark", "system"];
    const idx = order.indexOf(active);
    setTheme(order[(idx + 1) % order.length]!);
  };

  const Icon = active === "dark" ? Moon : active === "light" ? Sun : Monitor;

  const label =
    active === "light"
      ? "Theme: light. Activate dark mode."
      : active === "dark"
        ? "Theme: dark. Activate system theme."
        : "Theme: system. Activate light mode.";

  return (
    <button
      type="button"
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-900 shadow-sm transition hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100"
      aria-label={label}
      aria-pressed={mounted ? active === "dark" : undefined}
      onClick={cycle}
      disabled={!mounted}
    >
      <span className="sr-only">Cycle color theme</span>

      {mounted ? (
        <Icon className="h-4 w-4" aria-hidden />
      ) : (
        <span className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}
