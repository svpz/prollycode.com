"use client";

import { useMemo, useState } from "react";
import { diffLines, diffWords } from "diff";
import { PanelActions } from "./shared/panel-actions";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

export function DiffChecker() {
  const [original, setOriginal] = useState("");
  const [changed, setChanged] = useState("");
  const [mode, setMode] = useState<"lines" | "words">("lines");

  const parts = useMemo(() => {
    if (!original && !changed) return [];
    return mode === "lines" ? diffLines(original, changed) : diffWords(original, changed);
  }, [original, changed, mode]);

  const summary = useMemo(() => {
    let added = 0;
    let removed = 0;
    for (const part of parts) {
      const count = mode === "lines" ? part.value.split("\n").filter((l, i, arr) => !(i === arr.length - 1 && l === "")).length : 1;
      if (part.added) added += count;
      if (part.removed) removed += count;
    }
    return { added, removed };
  }, [parts, mode]);

  return (
    <ToolShell>
      <div className="mb-4 inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
        {(["lines", "words"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors",
              mode === m
                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
            )}
          >
            By {m}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ToolPanel label="Original" action={<PanelActions onClear={() => setOriginal("")} onUpload={setOriginal} />}>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            spellCheck={false}
            className="h-64 sm:h-80 w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
        </ToolPanel>
        <ToolPanel label="Changed" action={<PanelActions onClear={() => setChanged("")} onUpload={setChanged} />}>
          <textarea
            value={changed}
            onChange={(e) => setChanged(e.target.value)}
            spellCheck={false}
            className="h-64 sm:h-80 w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
        </ToolPanel>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            Diff
          </span>
          {(summary.added > 0 || summary.removed > 0) && (
            <span className="text-xs font-medium">
              <span className="text-green-600 dark:text-green-400">+{summary.added}</span>{" "}
              <span className="text-red-600 dark:text-red-400">-{summary.removed}</span>
            </span>
          )}
        </div>
        <pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono">
          {parts.length === 0 ? (
            <span className="text-neutral-400">Differences will appear here...</span>
          ) : (
            parts.map((part, i) => (
              <span
                key={i}
                className={cn(
                  part.added && "bg-green-200/70 dark:bg-green-500/20 text-green-800 dark:text-green-300",
                  part.removed && "bg-red-200/70 dark:bg-red-500/20 text-red-800 dark:text-red-300 line-through"
                )}
              >
                {part.value}
              </span>
            ))
          )}
        </pre>
      </div>
    </ToolShell>
  );
}
