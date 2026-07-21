"use client";

import { useMemo, useState } from "react";
import { StatBar } from "./shared/stat-bar";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

const FLAG_OPTIONS = ["g", "i", "m", "s"] as const;

const PRESETS = [
  { label: "Email", pattern: "[\\w.+-]+@[\\w-]+\\.[\\w.-]+" },
  { label: "URL", pattern: "https?:\\/\\/[^\\s]+" },
  { label: "IPv4", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b" },
  { label: "Hex color", pattern: "#(?:[0-9a-fA-F]{3}){1,2}\\b" },
  { label: "Digits", pattern: "\\d+" },
] as const;

export function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState<string[]>(["g"]);
  const [testString, setTestString] = useState("");

  const { matches, error } = useMemo(() => {
    if (!pattern || !testString) return { matches: [] as RegExpMatchArray[], error: null as string | null };
    try {
      const re = new RegExp(pattern, flags.join(""));
      if (!flags.includes("g")) {
        const m = testString.match(re);
        return { matches: m ? [m] : [], error: null as string | null };
      }
      const all = Array.from(testString.matchAll(re));
      return { matches: all, error: null as string | null };
    } catch (err) {
      return { matches: [] as RegExpMatchArray[], error: err instanceof Error ? err.message : "Invalid regex" };
    }
  }, [pattern, flags, testString]);

  function toggleFlag(f: string) {
    setFlags((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
  }

  const highlighted = useMemo(() => {
    if (!testString || matches.length === 0) return null;
    const parts: { text: string; match: boolean }[] = [];
    let lastIndex = 0;
    for (const m of matches) {
      const idx = m.index ?? 0;
      if (idx > lastIndex) parts.push({ text: testString.slice(lastIndex, idx), match: false });
      parts.push({ text: m[0], match: true });
      lastIndex = idx + m[0].length;
    }
    if (lastIndex < testString.length) parts.push({ text: testString.slice(lastIndex), match: false });
    return parts;
  }, [testString, matches]);

  return (
    <ToolShell>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex flex-1 min-w-[200px] items-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3">
          <span className="text-neutral-400 font-mono">/</span>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="pattern"
            spellCheck={false}
            className="flex-1 bg-transparent p-2 text-sm font-mono outline-none"
          />
          <span className="text-neutral-400 font-mono">/{flags.join("")}</span>
        </div>
        <div className="flex gap-1">
          {FLAG_OPTIONS.map((f) => (
            <button
              key={f}
              onClick={() => toggleFlag(f)}
              className={cn(
                "size-8 rounded-md text-sm font-mono font-medium transition-colors",
                flags.includes(f)
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                  : "border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
              )}
              title={{ g: "global", i: "ignore case", m: "multiline", s: "dotall" }[f]}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-neutral-500">Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => setPattern(p.pattern)}
            className="rounded-full border border-neutral-200 dark:border-neutral-800 px-2.5 py-1 text-xs text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900"
          >
            {p.label}
          </button>
        ))}
      </div>

      <ToolPanel label="Test string">
        <textarea
          value={testString}
          onChange={(e) => setTestString(e.target.value)}
          placeholder="Paste text to test your regex against..."
          spellCheck={false}
          className="h-56 sm:h-72 w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
        />
        <StatBar text={testString} />
      </ToolPanel>

      <div className="mt-4">
        <span className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          {error ? "Error" : `${matches.length} match${matches.length === 1 ? "" : "es"}`}
        </span>
        <div
          className={cn(
            "mt-2 min-h-16 whitespace-pre-wrap rounded-lg border p-3 text-sm font-mono",
            error
              ? "border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
              : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
          )}
        >
          {error
            ? error
            : highlighted
              ? highlighted.map((p, i) =>
                  p.match ? (
                    <mark key={i} className="rounded bg-yellow-200 dark:bg-yellow-500/30">
                      {p.text}
                    </mark>
                  ) : (
                    <span key={i}>{p.text}</span>
                  )
                )
              : <span className="text-neutral-400">Matches will be highlighted here...</span>}
        </div>
      </div>
    </ToolShell>
  );
}
