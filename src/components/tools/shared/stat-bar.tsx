import { computeTextStats, formatBytes } from "@/lib/text-stats";

export function StatBar({ text }: { text: string }) {
  const { chars, words, lines, bytes } = computeTextStats(text);
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-neutral-400 dark:text-neutral-500">
      <span>{chars.toLocaleString()} chars</span>
      <span>{words.toLocaleString()} words</span>
      <span>{lines.toLocaleString()} lines</span>
      <span>{formatBytes(bytes)}</span>
    </div>
  );
}
