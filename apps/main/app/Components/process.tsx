import {
  Search,
  PenTool,
  Code2,
  Rocket,
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discover",
    description:
      "We understand your goals, challenges, audience, and opportunities before writing a single line of code.",
    points: ["Strategy", "Research", "Requirements"],
  },
  {
    icon: PenTool,
    number: "02",
    title: "Design",
    description:
      "We turn strategy into intuitive digital experiences with thoughtful UX, visual systems, and prototypes.",
    points: ["UX Strategy", "UI Design", "Prototyping"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Develop",
    description:
      "Our engineers build secure, scalable, high-performance products using modern technologies.",
    points: ["Development", "Testing", "Integration"],
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deploy",
    description:
      "We launch, monitor, optimize, and continuously improve your product for long-term growth.",
    points: ["Launch", "Optimization", "Support"],
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-transparent">
      {/* =========================================================
          BACKGROUND
      ========================================================== */}

      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-brand/[0.05] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-brand-3/[0.04] blur-[130px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
        {/* =======================================================
            HEADER
        ======================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-brand" />

              <p className="text-[10px] font-bold tracking-[0.26em] text-brand">
                OUR APPROACH
              </p>
            </div>

            <h2 className="max-w-[600px] text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-fg sm:text-[48px] lg:text-[54px]">
              From First Idea
              <br />
              <span className="text-ocean">To Final Product.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <p className="max-w-[470px] text-[14px] leading-[1.8] text-fg/55 lg:text-right">
              Great digital products don&apos;t happen by accident. Our proven
              process brings strategy, design, engineering, and technology
              together at every stage.
            </p>

            <Link
              href="/about"
              className="group mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-brand"
            >
              Learn More About Us
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* =======================================================
            PROCESS TIMELINE
        ======================================================== */}

        <div className="relative mt-5 lg:mt-20">
          {/* Desktop connecting line */}
          <div className="absolute left-[8%] right-[8%] top-[31px] hidden h-px bg-gradient-to-r from-fg/[0.06] via-fg/[0.02] to-fg/[0.02] lg:block" />

          {/* Progress line */}
          <div className="absolute left-[8%] top-[30px] hidden h-[2px] w-[34%] bg-gradient-to-r from-brand to-brand-2 lg:block" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(
              ({ icon: Icon, number, title, description, points }, index) => (
                <div key={number} className="group relative">
                  {/* =================================================
                      STEP NUMBER / ICON
                  ================================================== */}

                  <div className="relative z-10 flex items-center">
                    {/* Main icon  show this when not mobile */}
                    <div className="hidden md:flex h-[64px] w-[64px] items-center justify-center rounded-2xl border border-fg/10 glass shadow-[0_10px_30px_rgba(2,6,23,0.45)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_15px_35px_rgba(94,234,212,0.14)]">
                      <Icon className="h-6 w-6 text-brand transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-7">
                    <div className="flex items-center gap-3">
                      {/* Mobile icon show this when mobile */}
                      <div className="flex md:hidden h-[22px] w-[22px]  items-center justify-center rounded-2xl shadow-[0_10px_30px_rgba(2,6,23,0.45)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_15px_35px_rgba(94,234,212,0.14)]">
                        <Icon className="h-6 w-6 text-brand transition-transform duration-500 group-hover:scale-110" />
                      </div>
                      <h3 className="text-[19px] font-bold tracking-[-0.02em] text-fg">
                        {title}
                      </h3>

                      <span className="h-px flex-1 bg-fg/10 transition-colors duration-300 group-hover:bg-brand" />
                    </div>

                    <p className="mt-3 max-w-full md:max-w-[280px] text-[13px] leading-[1.7] text-fg/55">
                      {description}
                    </p>

                    {/* Points */}
                    <div className="mt-5 space-y-2">
                      {points.map((point) => (
                        <div key={point} className="flex items-center gap-2">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand/10">
                            <Check className="h-2.5 w-2.5 text-brand" />
                          </span>

                          <span className="text-[10px] font-medium text-fg/55">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        {/* =======================================================
            BOTTOM BANNER
        ======================================================== */}

        <div className="relative mt-16 overflow-hidden rounded-2xl border border-fg/10 glass px-6 py-7 shadow-[0_15px_45px_rgba(2,6,23,0.45)] sm:px-8 lg:mt-20 lg:px-10">
          {/* Glow */}
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-brand/10 blur-[60px]" />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <Rocket className="h-4.5 w-4.5 text-brand" />
              </div>

              <div>
                <p className="text-[13px] font-bold text-fg">
                  Ready to turn your idea into reality?
                </p>

                <p className="mt-1 text-[12px] leading-relaxed text-fg/55">
                  Let&apos;s talk about your project and figure out the right
                  path forward.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full btn-ocean px-5 py-3 text-[12px] font-semibold text-on-accent transition-all duration-300"
            >
              Start Your Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
