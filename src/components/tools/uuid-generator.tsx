"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell } from "./shared/tool-shell";

function format(id: string, uppercase: boolean, noHyphens: boolean) {
  let out = id;
  if (noHyphens) out = out.replace(/-/g, "");
  if (uppercase) out = out.toUpperCase();
  return out;
}

export function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [rawUuids, setRawUuids] = useState<string[]>([]);

  useEffect(() => {
    setRawUuids(Array.from({ length: 5 }, () => crypto.randomUUID()));
  }, []);

  function regenerate(n = count) {
    setRawUuids(Array.from({ length: n }, () => crypto.randomUUID()));
  }

  const uuids = rawUuids.map((id) => format(id, uppercase, noHyphens));

  return (
    <ToolShell>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
          Count
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => {
              const n = Math.min(100, Math.max(1, Number(e.target.value) || 1));
              setCount(n);
              regenerate(n);
            }}
            className="w-20 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
          Uppercase
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
          <input type="checkbox" checked={noHyphens} onChange={(e) => setNoHyphens(e.target.checked)} />
          No hyphens
        </label>
        <button
          onClick={() => regenerate()}
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 dark:bg-white px-3 py-1.5 text-sm font-medium text-white dark:text-neutral-900 hover:opacity-90"
        >
          <RefreshCw className="size-3.5" /> Generate
        </button>
        <CopyButton value={uuids.join("\n")} className="ml-auto" />
      </div>
      <div className="mt-4 space-y-2">
        {uuids.map((id, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-2 font-mono text-sm"
          >
            {id}
            <CopyButton value={id} />
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
