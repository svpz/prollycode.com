"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell, ToolPanel } from "./shared/tool-shell";

function words(input: string): string[] {
  return input
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/[\s_\-]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

const CONVERTERS: Record<string, (input: string) => string> = {
  "camelCase": (i) => {
    const w = words(i);
    return w.map((word, idx) => (idx === 0 ? word : word[0].toUpperCase() + word.slice(1))).join("");
  },
  "PascalCase": (i) => words(i).map((w) => w[0].toUpperCase() + w.slice(1)).join(""),
  "snake_case": (i) => words(i).join("_"),
  "kebab-case": (i) => words(i).join("-"),
  "CONSTANT_CASE": (i) => words(i).join("_").toUpperCase(),
  "Title Case": (i) => words(i).map((w) => w[0].toUpperCase() + w.slice(1)).join(" "),
  "lower case": (i) => words(i).join(" "),
  "UPPER CASE": (i) => words(i).join(" ").toUpperCase(),
};

export function CaseConverter() {
  const [input, setInput] = useState("");

  const results = useMemo(() => {
    if (!input.trim()) return null;
    return Object.entries(CONVERTERS).map(([label, fn]) => [label, fn(input)] as const);
  }, [input]);

  return (
    <ToolShell>
      <ToolPanel label="Input text">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="hello world example"
          spellCheck={false}
          className="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
        />
      </ToolPanel>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {results?.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-2"
          >
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wide text-neutral-500">{label}</div>
              <div className="truncate font-mono text-sm">{value}</div>
            </div>
            <CopyButton value={value} />
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
