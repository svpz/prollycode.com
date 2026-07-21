"use client";

import { useMemo, useState } from "react";
import { PanelActions } from "./shared/panel-actions";
import { StatBar } from "./shared/stat-bar";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

const SAMPLE = `{"name":"Ada Lovelace","born":1815,"tags":["mathematician","programmer"],"active":true}`;

export function JsonFormatter() {
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [input, setInput] = useState("");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      const parsed = JSON.parse(input);
      return {
        output: mode === "format" ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed),
        error: null as string | null,
      };
    } catch (err) {
      return { output: "", error: err instanceof Error ? err.message : "Invalid JSON" };
    }
  }, [input, mode]);

  return (
    <ToolShell>
      <div className="mb-4 inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
        {(["format", "minify"] as const).map((m) => (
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
            {m}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ToolPanel
          label="JSON input"
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInput(SAMPLE)}
                className="text-xs font-medium text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
              >
                Load sample
              </button>
              <PanelActions onClear={() => setInput("")} onUpload={setInput} />
            </div>
          }
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your JSON here..."
            spellCheck={false}
            className="h-80 sm:h-[28rem] w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          <StatBar text={input} />
        </ToolPanel>
        <ToolPanel
          label={mode === "format" ? "Formatted output" : "Minified output"}
          action={<PanelActions value={output} downloadFilename="formatted.json" />}
        >
          <textarea
            value={error ? `Error: ${error}` : output}
            readOnly
            spellCheck={false}
            className={cn(
              "h-80 sm:h-[28rem] w-full resize-none rounded-lg border p-3 text-sm font-mono outline-none",
              error
                ? "border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
                : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
            )}
          />
          <StatBar text={output} />
        </ToolPanel>
      </div>
    </ToolShell>
  );
}
