"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";

const promises = ["Reply within 24 hours", "Fixed-price quotes", "You own 100% of the code"];

/* Flowing lines: sine waves twice as wide as the view, slid left forever. */
const WAVES = Array.from({ length: 12 }, (_, i) => {
  const y = 300 + i * 14;
  const amp = 18 + i * 4.5;
  let d = `M0 ${y} Q150 ${y - amp} 300 ${y}`;
  for (let x = 600; x <= 2400; x += 300) d += ` T${x} ${y}`;
  return { d, dur: 26 + (i % 5) * 6, opacity: 0.2 + (i / 12) * 0.5, width: i % 4 === 0 ? 1.6 : 1 };
});

export default function Hero() {
  const spotRef = useRef<HTMLDivElement>(null);

  // Soft light that follows the pointer.
  useEffect(() => {
    const el = spotRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden">
      {/* ---------- Animated background ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* drifting colour blobs */}
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />

        {/* fine grid fading out from the centre */}
        <div className="hero-grid absolute inset-0" />

        {/* flowing lines */}
        <svg
          className="hero-waves absolute inset-x-0 bottom-0 h-[46%] w-full"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="hero-wave" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="var(--brand)" />
              <stop offset="50%" stopColor="var(--brand-2)" />
              <stop offset="100%" stopColor="var(--brand-3)" />
            </linearGradient>
          </defs>
          {WAVES.map((w, i) => (
            <path
              key={i}
              d={w.d}
              fill="none"
              stroke="url(#hero-wave)"
              strokeWidth={w.width}
              strokeOpacity={w.opacity}
              className="hero-wave"
              style={{ animationDuration: `${w.dur}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
            />
          ))}
        </svg>

        {/* pointer spotlight */}
        <div ref={spotRef} className="hero-spot absolute inset-0" />

        {/* fade into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      {/* ---------- Message ---------- */}
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-32 text-center">
        <span className="hero-rise inline-flex items-center gap-2 rounded-full border border-fg/10 bg-fg/[0.04] px-4 py-1.5 text-[12px] font-medium text-fg/70 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          Websites · Apps · AI Automation
        </span>

        <h1 className="hero-rise mt-7 text-[44px] font-semibold leading-[1.04] tracking-[-0.04em] text-fg sm:text-[64px] lg:text-[80px]" style={{ animationDelay: "80ms" }}>
          Software that <span className="text-ocean">grows your business.</span>
        </h1>

        <p className="hero-rise mt-6 max-w-xl text-[16px] leading-[1.7] text-fg/60 sm:text-[18px]" style={{ animationDelay: "160ms" }}>
          We build websites, apps and automations that win you more customers
          and save your team hours every week.
        </p>

        <div className="hero-rise mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ animationDelay: "240ms" }}>
          <Link
            href="/contact"
            className="btn-ocean group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold sm:w-auto"
          >
            Get a free consultation
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/work"
            className="inline-flex h-13 w-full items-center justify-center rounded-full border border-fg/15 bg-fg/[0.04] px-8 text-[15px] font-semibold text-fg backdrop-blur-md transition-colors hover:border-brand/50 hover:text-brand sm:w-auto"
          >
            See our work
          </Link>
        </div>

        <ul className="hero-rise mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-fg/55" style={{ animationDelay: "320ms" }}>
          {promises.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-brand" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* scroll cue */}
      <div aria-hidden className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-9 w-5 justify-center rounded-full border border-fg/20 pt-1.5">
          <span className="hero-scroll h-1.5 w-1 rounded-full bg-fg/50" />
        </div>
      </div>
    </section>
  );
}
