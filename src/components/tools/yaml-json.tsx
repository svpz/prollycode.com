"use client";

import { useMemo, useState } from "react";
import * as yaml from "js-yaml";
import { PanelActions } from "./shared/panel-actions";
import { StatBar } from "./shared/stat-bar";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

const SAMPLE = `name: Ada Lovelace\nborn: 1815\ntags:\n  - mathematician\n  - programmer\nactive: true\n`;

export function YamlJsonTool() {
  const [mode, setMode] = useState<"yaml-to-json" | "json-to-yaml">("yaml-to-json");
  const [input, setInput] = useState("");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      if (mode === "yaml-to-json") {
        const parsed = yaml.load(input);
        return { output: JSON.stringify(parsed, null, 2), error: null as string | null };
      }
      const parsed = JSON.parse(input);
      return { output: yaml.dump(parsed), error: null as string | null };
    } catch (err) {
      return { output: "", error: err instanceof Error ? err.message : "Invalid input" };
    }
  }, [input, mode]);

  return (
    <ToolShell>
      <div className="mb-4 inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
        <button
          onClick={() => setMode("yaml-to-json")}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            mode === "yaml-to-json"
              ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
          )}
        >
          YAML → JSON
        </button>
        <button
          onClick={() => setMode("json-to-yaml")}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            mode === "json-to-yaml"
              ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
          )}
        >
          JSON → YAML
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ToolPanel
          label={mode === "yaml-to-json" ? "YAML input" : "JSON input"}
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInput(mode === "yaml-to-json" ? SAMPLE : JSON.stringify({ name: "Ada Lovelace", born: 1815 }, null, 2))}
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
            spellCheck={false}
            className="h-80 sm:h-[28rem] w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          <StatBar text={input} />
        </ToolPanel>
        <ToolPanel
          label={mode === "yaml-to-json" ? "JSON output" : "YAML output"}
          action={<PanelActions value={output} downloadFilename={mode === "yaml-to-json" ? "output.json" : "output.yaml"} />}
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
