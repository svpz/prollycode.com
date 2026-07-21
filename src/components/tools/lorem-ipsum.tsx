"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

const WORDS =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum".split(
    " "
  );

function makeSentence(minWords = 6, maxWords = 14) {
  const len = minWords + Math.floor(Math.random() * (maxWords - minWords));
  const picked = Array.from({ length: len }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);
  const sentence = picked.join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
}

function makeParagraph(sentences = 5) {
  return Array.from({ length: sentences }, () => makeSentence()).join(" ");
}

export function LoremIpsumGenerator() {
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount] = useState(3);
  const [seed, setSeed] = useState(0);
  const [htmlWrap, setHtmlWrap] = useState(false);
  const [output, setOutput] = useState("");

  useEffect(() => {
    if (unit === "words") {
      setOutput(Array.from({ length: count }, () => WORDS[Math.floor(Math.random() * WORDS.length)]).join(" "));
    } else if (unit === "sentences") {
      setOutput(Array.from({ length: count }, () => makeSentence()).join(" "));
    } else {
      const paragraphs = Array.from({ length: count }, () => makeParagraph());
      setOutput(htmlWrap ? paragraphs.map((p) => `<p>${p}</p>`).join("\n\n") : paragraphs.join("\n\n"));
    }
  }, [unit, count, seed, htmlWrap]);

  return (
    <ToolShell>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 p-1">
          {(["paragraphs", "sentences", "words"] as const).map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors",
                unit === u
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                  : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
              )}
            >
              {u}
            </button>
          ))}
        </div>
        <input
          type="number"
          min={1}
          max={50}
          value={count}
          onChange={(e) => setCount(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
          className="w-20 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2 py-1.5 text-sm outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
        />
        <button
          onClick={() => setSeed((s) => s + 1)}
          className="rounded-md bg-neutral-900 dark:bg-white px-3 py-1.5 text-sm font-medium text-white dark:text-neutral-900 hover:opacity-90"
        >
          Regenerate
        </button>
        {unit === "paragraphs" && (
          <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
            <input type="checkbox" checked={htmlWrap} onChange={(e) => setHtmlWrap(e.target.checked)} />
            Wrap in &lt;p&gt; tags
          </label>
        )}
        <CopyButton value={output} className="ml-auto" />
      </div>
      <pre className="mt-4 h-72 sm:h-96 overflow-auto whitespace-pre-wrap rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm">
        {output}
      </pre>
    </ToolShell>
  );
}
