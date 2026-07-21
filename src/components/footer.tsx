import Link from "next/link";
import { CATEGORY_LABELS, type ToolCategory } from "@/lib/tools/types";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="font-semibold">ProllyCode</div>
            <p className="mt-2 text-sm text-neutral-500">The best toolbox for developers.</p>
          </div>
          <div>
            <div className="text-sm font-medium">Categories</div>
            <ul className="mt-2 space-y-1.5">
              {(Object.keys(CATEGORY_LABELS) as ToolCategory[]).map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/tools?category=${cat}`}
                    className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                  >
                    {CATEGORY_LABELS[cat]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-sm font-medium">Site</div>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link href="/tools" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
                  All Tools
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs text-neutral-400">
          © {new Date().getFullYear()} ProllyCode. All tools run entirely in your browser — no data is sent to a server.
        </p>
      </div>
    </footer>
  );
}
