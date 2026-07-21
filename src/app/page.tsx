import Link from "next/link";
import { ToolSearch } from "@/components/tool-search";
import { TOOLS } from "@/lib/tools/registry";
import { CATEGORY_LABELS, type ToolCategory } from "@/lib/tools/types";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ProllyCode",
  url: "https://prollycode.com",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://prollycode.com/tools?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function Home() {
  const categories = Object.keys(CATEGORY_LABELS) as ToolCategory[];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          The best toolbox for developers.
        </h1>
        <p className="mt-4 max-w-xl text-neutral-600 dark:text-neutral-400">
          Free, fast, browser-based tools — no signup, no ads in your way, no data leaves your device.
        </p>
        <div className="mt-8 flex w-full justify-center">
          <ToolSearch />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Popular tools</h2>
          <Link href="/tools" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
            View all →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.slice(0, 6).map((t) => (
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
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="text-lg font-semibold">Categories</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => {
            const count = TOOLS.filter((t) => t.meta.category === cat).length;
            return (
              <Link
                key={cat}
                href={`/tools?category=${cat}`}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 hover:border-neutral-400 dark:hover:border-neutral-600"
              >
                <div className="font-medium">{CATEGORY_LABELS[cat]}</div>
                <div className="mt-0.5 text-xs text-neutral-500">{count} tool{count === 1 ? "" : "s"}</div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
