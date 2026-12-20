import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { projects } from "@/app/work/data";

const withCaseStudy = projects.filter((p) => p.caseStudy);

export function generateStaticParams() {
  return withCaseStudy.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = withCaseStudy.find((p) => p.slug === slug);
  if (!project?.caseStudy) return {};
  return {
    title: `${project.title} | Case Study`,
    description: project.caseStudy.metaDescription ?? project.caseStudy.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${project.title} | Crossord case study`,
      description: project.caseStudy.metaDescription ?? project.caseStudy.summary,
      images: project.cover ? [{ url: project.cover.src }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = withCaseStudy.find((p) => p.slug === slug);
  if (!project?.caseStudy) notFound();
  const cs = project.caseStudy;
  const others = withCaseStudy.filter((p) => p.slug !== slug);

  const facts = [
    { label: "Client", value: cs.client },
    { label: "Industry", value: cs.industry },
    { label: "Location", value: cs.location },
    { label: "Year", value: cs.year },
    { label: "Platform", value: cs.platform },
  ];

  return (
    <main className="min-h-screen bg-transparent">
      {/* HERO */}
      <section className="relative overflow-hidden bg-transparent text-fg">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="container relative mx-auto px-6 pt-32 pb-16 lg:px-8 lg:pt-40 lg:pb-20">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-fg/60 transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" /> All work
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge
              variant="outline"
              className="border-primary/40 bg-primary/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary"
            >
              {project.label}
            </Badge>
            {project.categories.map((c) => (
              <span key={c} className="rounded-full bg-fg/10 px-3 py-1 text-xs font-medium text-fg/70">
                {c}
              </span>
            ))}
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-fg/60">{cs.summary}</p>
          {project.liveUrl && (
            <div className="mt-8">
              <Button asChild size="lg" className="gap-2 font-semibold">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  View live site <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* COVER + FACTS */}
      <section className="bg-transparent">
        <div className="container mx-auto px-6 py-16 lg:px-8 lg:py-20">
          {project.cover && (
            <div className="overflow-hidden rounded-2xl border border-fg/10 glass shadow-sm">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={1526}
                height={784}
                priority
                sizes="(min-width: 1024px) 1200px, 100vw"
                className="h-auto w-full"
              />
            </div>
          )}
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-fg/45">{f.label}</dt>
                <dd className="mt-2 text-sm leading-6 text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CHALLENGE + GOALS */}
      <section className="container mx-auto grid gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The challenge</h2>
          <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-fg">{project.problem}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Goals</h2>
          <ul className="mt-4 space-y-4">
            {cs.goals.map((g) => (
              <li key={g} className="flex gap-3 text-fg/65">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span className="leading-7">{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BEFORE */}
      {cs.before && (
        <section className="container mx-auto px-6 pb-20 lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Before</h2>
          <figure className="mt-4">
            <div className="overflow-hidden rounded-2xl border border-fg/10">
              <Image src={cs.before.src} alt={cs.before.alt} width={1526} height={784} sizes="(min-width: 1024px) 1200px, 100vw" className="h-auto w-full" />
            </div>
            {cs.before.caption && <figcaption className="mt-3 text-sm text-fg/55">{cs.before.caption}</figcaption>}
          </figure>
        </section>
      )}

      {/* APPROACH */}
      <section className="bg-transparent">
        <div className="container mx-auto px-6 py-20 lg:px-8 lg:py-24">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our approach</h2>
          <p className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-fg">How we solved it</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {cs.approach.map((a, i) => (
              <div key={a.title} className="rounded-2xl border border-fg/10 glass p-7">
                <span className="text-xs font-semibold text-primary">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-fg">{a.title}</h3>
                <p className="mt-2 leading-7 text-fg/65">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="container mx-auto px-6 py-20 lg:px-8 lg:py-24">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {cs.before ? "After" : "The result"}
        </h2>
        <div className="mt-6 space-y-12">
          {cs.gallery.map((g) => (
            <figure key={g.src}>
              <div className="overflow-hidden rounded-2xl border border-fg/10 shadow-sm">
                <Image src={g.src} alt={g.alt} width={1526} height={784} sizes="(min-width: 1024px) 1200px, 100vw" className="h-auto w-full" />
              </div>
              {g.caption && <figcaption className="mt-3 text-sm text-fg/55">{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      {/* FEATURES + DELIVERABLES */}
      <section className="bg-transparent">
        <div className="container mx-auto grid gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Key features</h2>
            <ul className="mt-4 space-y-3">
              {cs.features.map((f) => (
                <li key={f} className="flex gap-3 text-fg/65">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-7">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What we delivered</h2>
            <ul className="mt-4 space-y-3">
              {cs.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-fg/65">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-7">{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-md border border-fg/10 glass px-2.5 py-1 text-xs font-medium text-fg/55">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOME */}
      <section className="container mx-auto px-6 py-20 lg:px-8 lg:py-24">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The outcome</h2>
        <p className="mt-4 max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-fg">{project.outcome}</p>
        {cs.note && <p className="mt-6 max-w-3xl text-sm text-fg/55">{cs.note}</p>}
        {others.length > 0 && (
          <div className="mt-12 border-t border-fg/10 pt-8">
            <p className="text-sm font-semibold text-fg">More case studies</p>
            <div className="mt-3 flex flex-wrap gap-6">
              {others.map((o) => (
                <Link key={o.slug} href={`/work/${o.slug}`} className="group inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {o.title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-transparent text-fg">
        <div className="container mx-auto px-6 py-20 text-center lg:px-8 lg:py-28">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight tracking-tight lg:text-4xl">
            Want a website like this?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-fg/55">{project.offer}</p>
          <Button asChild size="lg" className="mt-8 gap-2 font-semibold">
            <Link href="/contact">
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
