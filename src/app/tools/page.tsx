import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS } from "@/lib/tools/registry";
import { CATEGORY_LABELS, type ToolCategory } from "@/lib/tools/types";

export const metadata: Metadata = {
  title: "All Developer Tools",
  description: "Browse every free developer tool on ProllyCode, organized by category.",
  alternates: { canonical: "/tools" },
};

export default async function ToolsIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const activeCategory = category as ToolCategory | undefined;
  const categories = Object.keys(CATEGORY_LABELS) as ToolCategory[];

  const query = q?.trim().toLowerCase();
  const filtered = TOOLS.filter((t) => {
    if (activeCategory && t.meta.category !== activeCategory) return false;
    if (!query) return true;
    return (
      t.meta.name.toLowerCase().includes(query) ||
      t.meta.shortDescription.toLowerCase().includes(query) ||
      t.meta.keywords.some((k) => k.toLowerCase().includes(query))
    );
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">All Developer Tools</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        {query ? (
          <>
            {filtered.length} result{filtered.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
          </>
        ) : (
          <>{TOOLS.length} free tools, all running in your browser. No signup required.</>
        )}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/tools"
          className={`rounded-full border px-3 py-1.5 text-sm ${
            !activeCategory
              ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
              : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300"
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/tools?category=${cat}`}
            className={`rounded-full border px-3 py-1.5 text-sm ${
              activeCategory === cat
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300"
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <Link
            key={t.meta.slug}
            href={`/tools/${t.meta.slug}`}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 hover:border-neutral-400 dark:hover:border-neutral-600"
          >
            <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              {CATEGORY_LABELS[t.meta.category]}
            </div>
            <div className="mt-1 font-medium">{t.meta.name}</div>
            <p className="mt-1 text-sm text-neutral-500 line-clamp-2">{t.meta.shortDescription}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
