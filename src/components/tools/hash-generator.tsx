"use client";

import { useEffect, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";
import { formatBytes } from "@/lib/text-stats";

const ALGORITHMS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;

async function digestBuffer(algorithm: string, data: BufferSource) {
  const buffer = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function HashGenerator() {
  const [mode, setMode] = useState<"text" | "file">("text");
  const [input, setInput] = useState("");
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mode !== "text") return;
    let cancelled = false;
    if (!input) {
      setHashes({});
      return;
    }
    (async () => {
      const data = new TextEncoder().encode(input);
      const entries = await Promise.all(
        ALGORITHMS.map(async (alg) => [alg, await digestBuffer(alg, data)] as const)
      );
      if (!cancelled) setHashes(Object.fromEntries(entries));
    })();
    return () => {
      cancelled = true;
    };
  }, [input, mode]);

  async function handleFile(file: File) {
    setFileInfo({ name: file.name, size: file.size });
    const buffer = await file.arrayBuffer();
    const entries = await Promise.all(
      ALGORITHMS.map(async (alg) => [alg, await digestBuffer(alg, buffer)] as const)
    );
    setHashes(Object.fromEntries(entries));
  }

  return (
    <ToolShell>
      <div className="mb-4 inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
        {(["text", "file"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setHashes({});
              setFileInfo(null);
            }}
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

      {mode === "text" ? (
        <ToolPanel label="Text to hash">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste text..."
            spellCheck={false}
            className="h-28 w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
        </ToolPanel>
      ) : (
        <ToolPanel label="File to hash">
          <input
            ref={fileRef}
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
              e.target.value = "";
            }}
          />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex h-28 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-sm text-neutral-500 hover:border-neutral-400 dark:hover:border-neutral-600"
          >
            <Upload className="size-5" />
            {fileInfo ? (
              <span>
                {fileInfo.name} ({formatBytes(fileInfo.size)})
              </span>
            ) : (
              <span>Click to choose a file — hashed entirely in your browser</span>
            )}
          </button>
        </ToolPanel>
      )}

      <div className="mt-4 space-y-2">
        {ALGORITHMS.map((alg) => (
          <div key={alg} className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">{alg}</span>
              <CopyButton value={hashes[alg] ?? ""} />
            </div>
            <div className={cn("mt-0.5 truncate font-mono text-sm", !hashes[alg] && "text-neutral-400")}>
              {hashes[alg] ?? "Waiting for input..."}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
        Hashing runs entirely in your browser via the Web Crypto API — nothing is uploaded to a server, even in
        file mode. MD5 is intentionally omitted since it&apos;s cryptographically broken; use SHA-256 or better
        for anything security-related.
      </p>
    </ToolShell>
  );
}
