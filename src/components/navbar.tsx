import Link from "next/link";
import { Braces } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Braces className="size-5" />
          ProllyCode
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-neutral-600 dark:text-neutral-300 sm:flex">
          <Link href="/tools" className="hover:text-neutral-900 dark:hover:text-white">
            All Tools
          </Link>
          <Link href="/#categories" className="hover:text-neutral-900 dark:hover:text-white">
            Categories
          </Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
