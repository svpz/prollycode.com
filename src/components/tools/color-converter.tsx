"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell, ToolPanel } from "./shared/tool-shell";

function parseColor(input: string): { r: number; g: number; b: number } | null {
  const hex = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return {
      r: parseInt(hex[0] + hex[0], 16),
      g: parseInt(hex[1] + hex[1], 16),
      b: parseInt(hex[2] + hex[2], 16),
    };
  }
  const rgbMatch = input.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbMatch) {
    return { r: Number(rgbMatch[1]), g: Number(rgbMatch[2]), b: Number(rgbMatch[3]) };
  }
  const hslMatch = input.match(/hsla?\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%/i);
  if (hslMatch) {
    return hslToRgb(Number(hslMatch[1]), Number(hslMatch[2]), Number(hslMatch[3]));
  }
  return null;
}

function hslToRgb(h: number, s: number, l: number) {
  const sN = s / 100;
  const lN = l / 100;
  const c = (1 - Math.abs(2 * lN - 1)) * sN;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lN - c / 2;
  let [r, g, b] = [0, 0, 0];
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function rgbToHex(r: number, g: number, b: number) {
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

function rgbToHsl(r: number, g: number, b: number) {
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rN) h = ((gN - bN) / d + (gN < bN ? 6 : 0)) * 60;
  else if (max === gN) h = ((bN - rN) / d + 2) * 60;
  else h = ((rN - gN) / d + 4) * 60;
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function relativeLuminance(r: number, g: number, b: number) {
  const [rs, gs, bs] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(rgb: { r: number; g: number; b: number }, against: "white" | "black") {
  const l1 = relativeLuminance(rgb.r, rgb.g, rgb.b);
  const l2 = against === "white" ? 1 : 0;
  const [lighter, darker] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (lighter + 0.05) / (darker + 0.05);
}

function contrastLabel(ratio: number) {
  if (ratio >= 7) return { label: "AAA", color: "text-green-600 dark:text-green-400" };
  if (ratio >= 4.5) return { label: "AA", color: "text-green-600 dark:text-green-400" };
  if (ratio >= 3) return { label: "AA Large only", color: "text-amber-500" };
  return { label: "Fail", color: "text-red-500" };
}

export function ColorConverter() {
  const [input, setInput] = useState("#7c3aed");

  const rgb = useMemo(() => parseColor(input), [input]);
  const hsl = useMemo(() => (rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null), [rgb]);
  const hex = useMemo(() => (rgb ? rgbToHex(rgb.r, rgb.g, rgb.b) : null), [rgb]);

  const formats = rgb && hsl && hex
    ? [
        ["HEX", hex],
        ["RGB", `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`],
        ["HSL", `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`],
      ]
    : [];

  const whiteContrast = rgb ? contrastRatio(rgb, "white") : null;
  const blackContrast = rgb ? contrastRatio(rgb, "black") : null;

  return (
    <ToolShell>
      <ToolPanel label="Color (hex, rgb, or hsl)">
        <div className="flex items-center gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="#7c3aed, rgb(124,58,237), hsl(262,83%,58%)"
            spellCheck={false}
            className="flex-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
          />
          <input
            type="color"
            value={hex ?? "#7c3aed"}
            onChange={(e) => setInput(e.target.value)}
            className="size-11 shrink-0 cursor-pointer rounded-lg border border-neutral-200 dark:border-neutral-800 bg-transparent p-0"
          />
        </div>
      </ToolPanel>

      {!rgb && input.trim() && (
        <p className="mt-3 text-sm text-red-500">Couldn&apos;t parse that as a color.</p>
      )}

      {formats.length > 0 && (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {formats.map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-2"
            >
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wide text-neutral-500">{label}</div>
                <div className="truncate font-mono text-sm">{value}</div>
              </div>
              <CopyButton value={value as string} />
            </div>
          ))}
        </div>
      )}

      {whiteContrast && blackContrast && (
        <div className="mt-4">
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            WCAG contrast (as text color)
          </span>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white px-3 py-2 text-neutral-900">
              <span className="text-sm">On white</span>
              <span className="text-sm font-medium">
                {whiteContrast.toFixed(2)}:1{" "}
                <span className={contrastLabel(whiteContrast).color}>{contrastLabel(whiteContrast).label}</span>
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 text-neutral-100">
              <span className="text-sm">On black</span>
              <span className="text-sm font-medium">
                {blackContrast.toFixed(2)}:1{" "}
                <span className={contrastLabel(blackContrast).color}>{contrastLabel(blackContrast).label}</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </ToolShell>
  );
}
