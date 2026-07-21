"use client";

import { useMemo, useState } from "react";
import { PanelActions } from "./shared/panel-actions";
import { StatBar } from "./shared/stat-bar";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

function encodeBase64(input: string) {
  return btoa(unescape(encodeURIComponent(input)));
}

function decodeBase64(input: string) {
  return decodeURIComponent(escape(atob(input.trim())));
}

export function Base64Tool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      const result = mode === "encode" ? encodeBase64(input) : decodeBase64(input);
      return { output: result, error: null as string | null };
    } catch {
      return { output: "", error: "Invalid input for " + mode };
    }
  }, [input, mode]);

  return (
    <ToolShell>
      <div className="mb-4 inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
        {(["encode", "decode"] as const).map((m) => (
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
          label={mode === "encode" ? "Plain text" : "Base64"}
          action={<PanelActions onClear={() => setInput("")} onUpload={setInput} />}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "Type text to encode..." : "Paste base64 to decode..."}
            spellCheck={false}
            className="h-72 sm:h-96 w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          <StatBar text={input} />
        </ToolPanel>
        <ToolPanel
          label={mode === "encode" ? "Base64" : "Plain text"}
          action={<PanelActions value={output} downloadFilename={mode === "encode" ? "encoded.txt" : "decoded.txt"} />}
        >
          <textarea
            value={error ?? output}
            readOnly
            spellCheck={false}
            className={cn(
              "h-72 sm:h-96 w-full resize-none rounded-lg border p-3 text-sm font-mono outline-none",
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
