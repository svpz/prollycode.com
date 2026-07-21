"use client";

import { useRef } from "react";
import { Download, Trash2, Upload } from "lucide-react";
import { CopyButton } from "./copy-button";

interface PanelActionsProps {
  value?: string;
  onClear?: () => void;
  onUpload?: (text: string) => void;
  downloadFilename?: string;
}

export function PanelActions({ value, onClear, onUpload, downloadFilename }: PanelActionsProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  function handleDownload() {
    if (!value) return;
    const blob = new Blob([value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadFilename ?? "output.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !onUpload) return;
    const reader = new FileReader();
    reader.onload = () => onUpload(String(reader.result ?? ""));
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="flex items-center gap-1">
      {onUpload && (
        <>
          <input ref={fileRef} type="file" onChange={handleFileChange} className="hidden" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            title="Upload a file"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 px-2.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900"
          >
            <Upload className="size-3.5" />
          </button>
        </>
      )}
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          title="Clear"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 px-2.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900"
        >
          <Trash2 className="size-3.5" />
        </button>
      )}
      {downloadFilename && (
        <button
          type="button"
          onClick={handleDownload}
          disabled={!value}
          title="Download"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 px-2.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 disabled:opacity-40"
        >
          <Download className="size-3.5" />
        </button>
      )}
      {value !== undefined && <CopyButton value={value} />}
    </div>
  );
}
