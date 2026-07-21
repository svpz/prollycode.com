import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { TOOLS, getToolBySlug, getRelatedTools } from "@/lib/tools/registry";
import { CATEGORY_LABELS } from "@/lib/tools/types";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.meta.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getToolBySlug(slug);
  if (!entry) return {};
  const { meta } = entry;
  const url = `/tools/${meta.slug}`;
  return {
    title: meta.name,
    description: meta.shortDescription,
    keywords: meta.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: meta.name,
      description: meta.shortDescription,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.name,
      description: meta.shortDescription,
    },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getToolBySlug(slug);
  if (!entry) notFound();

  const { meta, Component } = entry;
  const related = getRelatedTools(entry);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: meta.name,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any (runs in browser)",
        description: meta.shortDescription,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: meta.content.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://prollycode.com/" },
          { "@type": "ListItem", position: 2, name: "Tools", item: "https://prollycode.com/tools" },
          { "@type": "ListItem", position: 3, name: meta.name, item: `https://prollycode.com/tools/${meta.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mb-4 flex items-center gap-1.5 text-sm text-neutral-500">
        <Link href="/" className="hover:text-neutral-800 dark:hover:text-neutral-200">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/tools" className="hover:text-neutral-800 dark:hover:text-neutral-200">
          Tools
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-neutral-700 dark:text-neutral-300">{meta.name}</span>
      </nav>

      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        {CATEGORY_LABELS[meta.category]}
      </div>
      <h1 className="text-2xl font-semibold sm:text-3xl">{meta.name}</h1>
      <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">{meta.shortDescription}</p>

      <div className="mt-6">
        <Component />
      </div>

      <article className="prose prose-neutral dark:prose-invert mt-12 max-w-none">
        <h2>About this tool</h2>
        <p>{meta.content.intro}</p>

        <h2>How it works</h2>
        <ol>
          {meta.content.howItWorks.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <h2>Frequently asked questions</h2>
        {meta.content.faq.map((f, i) => (
          <div key={i}>
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </div>
        ))}
      </article>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-lg font-semibold">Related tools</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.meta.slug}
                href={`/tools/${r.meta.slug}`}
                className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-3 hover:border-neutral-400 dark:hover:border-neutral-600"
              >
                <div className="text-sm font-medium">{r.meta.name}</div>
                <div className="mt-1 text-xs text-neutral-500 line-clamp-2">{r.meta.shortDescription}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
