"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell, ToolPanel } from "./shared/tool-shell";

export function UnixTimestampTool() {
  const [timestamp, setTimestamp] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Math.floor(Date.now() / 1000));
  }, []);

  const fromTimestamp = useMemo(() => {
    if (!timestamp.trim()) return null;
    const n = Number(timestamp);
    if (Number.isNaN(n)) return { error: "Not a valid number" as const };
    const ms = timestamp.length > 10 ? n : n * 1000;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return { error: "Not a valid timestamp" as const };
    return {
      utc: date.toUTCString(),
      iso: date.toISOString(),
      local: date.toString(),
      relative: relativeTime(date),
    };
  }, [timestamp]);

  const fromDate = useMemo(() => {
    if (!dateInput.trim()) return null;
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) return { error: "Not a valid date" as const };
    return { seconds: Math.floor(date.getTime() / 1000), ms: date.getTime() };
  }, [dateInput]);

  return (
    <ToolShell>
      <div className="mb-4 flex items-center justify-between rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-2">
        <span className="text-sm text-neutral-600 dark:text-neutral-300">Current Unix timestamp</span>
        <div className="flex items-center gap-2 font-mono text-sm">
          {now ?? "…"}
          <CopyButton value={now?.toString() ?? ""} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ToolPanel label="Unix timestamp → date">
          <input
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            placeholder="1700000000 (seconds or milliseconds)"
            spellCheck={false}
            className="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          {fromTimestamp && (
            <div className="mt-2 space-y-1.5 text-sm">
              {"error" in fromTimestamp ? (
                <p className="text-red-500">{fromTimestamp.error}</p>
              ) : (
                <>
                  <Row label="UTC" value={fromTimestamp.utc} />
                  <Row label="ISO 8601" value={fromTimestamp.iso} />
                  <Row label="Local" value={fromTimestamp.local} />
                  <Row label="Relative" value={fromTimestamp.relative} />
                </>
              )}
            </div>
          )}
        </ToolPanel>

        <ToolPanel label="Date → Unix timestamp">
          <input
            type="datetime-local"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          {fromDate && (
            <div className="mt-2 space-y-1.5 text-sm">
              {"error" in fromDate ? (
                <p className="text-red-500">{fromDate.error}</p>
              ) : (
                <>
                  <Row label="Seconds" value={String(fromDate.seconds)} />
                  <Row label="Milliseconds" value={String(fromDate.ms)} />
                </>
              )}
            </div>
          )}
        </ToolPanel>
      </div>
    </ToolShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-md bg-neutral-50 dark:bg-neutral-900 px-2 py-1.5">
      <span className="shrink-0 text-xs uppercase tracking-wide text-neutral-500">{label}</span>
      <span className="truncate font-mono text-xs">{value}</span>
      <CopyButton value={value} />
    </div>
  );
}

function relativeTime(date: Date) {
  const diffMs = date.getTime() - Date.now();
  const diffSec = Math.round(diffMs / 1000);
  const abs = Math.abs(diffSec);
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [30, "day"],
    [12, "month"],
    [Infinity, "year"],
  ];
  let value = diffSec;
  let unit: Intl.RelativeTimeFormatUnit = "second";
  let acc = 1;
  for (const [amount, u] of units) {
    if (abs < acc * amount) {
      unit = u;
      value = Math.round(diffSec / acc);
      break;
    }
    acc *= amount;
  }
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(value, unit);
}
