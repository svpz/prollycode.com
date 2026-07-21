"use client";

import { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { PanelActions } from "./shared/panel-actions";
import { StatBar } from "./shared/stat-bar";
import { ToolShell, ToolPanel } from "./shared/tool-shell";

const SAMPLE = `# Hello world\n\nThis is **bold**, this is *italic*.\n\n- item one\n- item two\n\n\`\`\`js\nconsole.log("hi");\n\`\`\`\n\n[ProllyCode](https://prollycode.com)\n`;

export function MarkdownPreview() {
  const [input, setInput] = useState("");
  const [html, setHtml] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const raw = await marked.parse(input);
      const clean = DOMPurify.sanitize(raw);
      if (!cancelled) setHtml(clean);
    })();
    return () => {
      cancelled = true;
    };
  }, [input]);

  return (
    <ToolShell>
      <div className="grid gap-4 md:grid-cols-2">
        <ToolPanel
          label="Markdown"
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
            placeholder="Type markdown here..."
            spellCheck={false}
            className="h-80 sm:h-[28rem] w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          <StatBar text={input} />
        </ToolPanel>
        <ToolPanel label="Preview" action={<PanelActions value={input} downloadFilename="document.md" />}>
          <div
            className="prose prose-neutral dark:prose-invert h-80 sm:h-[28rem] max-w-none overflow-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 text-sm"
            dangerouslySetInnerHTML={{ __html: html || "<p class='text-neutral-400'>Preview will appear here...</p>" }}
          />
        </ToolPanel>
      </div>
    </ToolShell>
  );
}
