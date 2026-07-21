"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import { TOOLS } from "@/lib/tools/registry";

export function ToolSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const [query, setQuery] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(TOOLS, {
        keys: [
          { name: "meta.name", weight: 2 },
          { name: "meta.keywords", weight: 1.5 },
          { name: "meta.shortDescription", weight: 1 },
        ],
        threshold: 0.35,
      }),
    []
  );

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return fuse.search(query).slice(0, 8);
  }, [fuse, query]);

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-2.5 shadow-sm">
        <Search className="size-4 shrink-0 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={autoFocus}
          placeholder="Search tools — JSON, JWT, UUID, regex..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search">
            <X className="size-4 text-neutral-400 hover:text-neutral-600" />
          </button>
        )}
      </div>
      {results.length > 0 && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-lg">
          {results.map(({ item }) => (
            <Link
              key={item.meta.slug}
              href={`/tools/${item.meta.slug}`}
              onClick={() => setQuery("")}
              className="block border-b border-neutral-100 dark:border-neutral-900 last:border-0 px-4 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-900"
            >
              <div className="text-sm font-medium">{item.meta.name}</div>
              <div className="truncate text-xs text-neutral-500">{item.meta.shortDescription}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
