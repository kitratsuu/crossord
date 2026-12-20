import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-6 pb-20 pt-36">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[120px]" />

      <div className="relative mx-auto max-w-xl text-center">
        <p className="text-ocean text-[96px] font-semibold leading-none tracking-[-0.05em] sm:text-[128px]">
          404
        </p>
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">
          This page drifted away.
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-fg/60">
          The link may be old or mistyped. Head back home, or jump to one of
          these pages.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn-ocean inline-flex h-12 items-center gap-2 rounded-full px-7 text-[14px] font-semibold"
          >
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-full border border-fg/15 bg-fg/[0.04] px-7 text-[14px] font-semibold text-fg transition-colors hover:border-brand/50 hover:text-brand"
          >
            Talk to us
          </Link>
        </div>

        <nav aria-label="Popular pages" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-fg/55 transition-colors hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
