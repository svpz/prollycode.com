"use client";

import { useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell } from "./shared/tool-shell";
import { cn } from "@/lib/utils";
import { WORDLIST } from "@/lib/wordlist";

const CHARSETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

const AMBIGUOUS = /[il1LoO0]/;

function secureRandomIndex(max: number) {
  return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}

function generatePassword(length: number, options: Record<keyof typeof CHARSETS, boolean>, excludeAmbiguous: boolean) {
  let pool = (Object.keys(CHARSETS) as (keyof typeof CHARSETS)[])
    .filter((k) => options[k])
    .map((k) => CHARSETS[k])
    .join("");
  if (excludeAmbiguous) pool = pool.replace(new RegExp(AMBIGUOUS, "g"), "");
  if (!pool) return "";
  const bytes = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(bytes, (n) => pool[n % pool.length]).join("");
}

function generatePassphrase(wordCount: number, separator: string, capitalize: boolean) {
  const words = Array.from({ length: wordCount }, () => WORDLIST[secureRandomIndex(WORDLIST.length)]);
  return words.map((w) => (capitalize ? w[0].toUpperCase() + w.slice(1) : w)).join(separator);
}

function estimateEntropyBits(length: number, options: Record<keyof typeof CHARSETS, boolean>, excludeAmbiguous: boolean) {
  let poolSize = (Object.keys(CHARSETS) as (keyof typeof CHARSETS)[])
    .filter((k) => options[k])
    .reduce((sum, k) => sum + CHARSETS[k].length, 0);
  if (excludeAmbiguous) poolSize = Math.max(1, poolSize - 6);
  if (poolSize === 0) return 0;
  return Math.round(length * Math.log2(poolSize));
}

export function PasswordGenerator() {
  const [mode, setMode] = useState<"characters" | "passphrase">("characters");
  const [length, setLength] = useState(20);
  const [options, setOptions] = useState({ lower: true, upper: true, digits: true, symbols: true });
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [wordCount, setWordCount] = useState(4);
  const [password, setPassword] = useState("");

  function regenerate() {
    if (mode === "characters") {
      setPassword(generatePassword(length, options, excludeAmbiguous));
    } else {
      setPassword(generatePassphrase(wordCount, "-", true));
    }
  }

  useEffect(() => {
    regenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, length, options, excludeAmbiguous, wordCount]);

  const bits = useMemo(
    () =>
      mode === "characters"
        ? estimateEntropyBits(length, options, excludeAmbiguous)
        : Math.round(wordCount * Math.log2(WORDLIST.length)),
    [mode, length, options, excludeAmbiguous, wordCount]
  );
  const strength = bits < 40 ? "Weak" : bits < 60 ? "Okay" : bits < 80 ? "Strong" : "Very strong";
  const strengthColor =
    bits < 40 ? "text-red-500" : bits < 60 ? "text-amber-500" : bits < 80 ? "text-green-600" : "text-green-500";

  return (
    <ToolShell>
      <div className="mb-4 inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
        {(["characters", "passphrase"] as const).map((m) => (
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

      <div className="flex items-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-3 font-mono text-lg break-all">
        {password || "Adjust options to generate"}
        <div className="ml-auto flex shrink-0 gap-2">
          <button
            onClick={regenerate}
            className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 dark:bg-white px-3 py-1.5 text-sm font-medium text-white dark:text-neutral-900 hover:opacity-90"
          >
            <RefreshCw className="size-3.5" /> New
          </button>
          <CopyButton value={password} />
        </div>
      </div>

      <p className={`mt-2 text-xs font-medium ${strengthColor}`}>
        {strength} — ~{bits} bits of entropy
      </p>

      {mode === "characters" ? (
        <div className="mt-4 space-y-4">
          <label className="flex items-center justify-between text-sm">
            Length: {length}
            <input
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="ml-4 flex-1"
            />
          </label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(Object.keys(CHARSETS) as (keyof typeof CHARSETS)[]).map((k) => (
              <label key={k} className="flex items-center gap-2 text-sm capitalize">
                <input
                  type="checkbox"
                  checked={options[k]}
                  onChange={(e) => setOptions((prev) => ({ ...prev, [k]: e.target.checked }))}
                />
                {k}
              </label>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={excludeAmbiguous} onChange={(e) => setExcludeAmbiguous(e.target.checked)} />
            Exclude ambiguous characters (i, l, 1, L, o, O, 0)
          </label>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <label className="flex items-center justify-between text-sm">
            Word count: {wordCount}
            <input
              type="range"
              min={3}
              max={10}
              value={wordCount}
              onChange={(e) => setWordCount(Number(e.target.value))}
              className="ml-4 flex-1"
            />
          </label>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Words are joined with hyphens and capitalized — easier to type and remember than random characters,
            at comparable or better entropy for the same length.
          </p>
        </div>
      )}
    </ToolShell>
  );
}
