import type { Metadata } from "next";
import Link from "next/link";
import { SECTIONS, getSectionTopics } from "@/lib/markdown";
import { TEMPLATES } from "@/lib/templates";
import {
  CLUSTER,
  getDayCount,
  getGuideCount,
  getStageCount,
  getTemplateCount,
  getUserCounts,
} from "@/lib/site-stats";

// Copy on this page follows docs/brandscript.md (dated 2026-12-13).
// Section order: hero, problem, guide, plan, call to action, stakes and success.

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const DAY_SUMMARY: Record<number, string> = {
  1: "Decide who it's for, what it costs and what you say. Write COMPANY.md, the brief every agent reads.",
  2: "Set up SEO, blog posts, a social calendar and email. Hand the repeat writing to a content agent.",
  3: "Pick your channels, start outreach and show up in the communities your customers use.",
  4: "Wire up analytics, payments, onboarding and pricing so visitors can become customers.",
  5: "Run a coordinated launch, then settle into a weekly routine that keeps going after launch day.",
};

const STACK = [
  { name: "Cloudflare", role: "Hosting (Workers with static assets), DNS, R2 storage and email sending" },
  { name: "Convex", role: "Database and server functions" },
  { name: "Clerk", role: "Sign-in" },
  { name: "Stripe", role: "Billing" },
  { name: "Astro", role: "Content and marketing sites" },
  { name: "Claude Code", role: "The AI coding agent that builds and ships the work" },
];

export default function HomePage() {
  const guideCount = getGuideCount();
  const templateCount = getTemplateCount();
  const dayCount = getDayCount();
  const stageCount = getStageCount();
  const da = getUserCounts("dataadvantage");
  const firstSection = SECTIONS[0];

  return (
    <div>
      {/* Hero: what the customer wants, then the plan, then one main button */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="hero-glow absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brand-400">
              For founders with a product ready to ship
            </p>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
              Launch your product.{" "}
              <span className="gradient-text">Keep it running after launch day.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl text-balance">
              You built it. Now get it in front of the people it&apos;s for. LaunchWeek is a free {dayCount}-day
              go-to-market playbook with {guideCount} guides, plus {templateCount} agent templates that keep your
              marketing going once the launch is over.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/${firstSection.slug}`}
                className="inline-flex min-h-11 items-center rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 hover:shadow-brand-500/40"
              >
                Start {firstSection.label} →
              </Link>
              <Link
                href="/templates"
                className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
              >
                Or get the agent templates
              </Link>
            </div>
            <p className="mt-6 text-sm text-slate-400">Free. No sign-up.</p>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-slate-200/60 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 py-14">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Building it was the part you knew how to do.
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
                Too many tasks, no order
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Positioning, pricing, content, channels, conversion and launch day. Every tutorial covers one piece
                and none of them says what comes first.
              </p>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
                Launching feels risky
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                It&apos;s easy to feel like a builder, not a marketer. So the launch keeps slipping, and you go back
                to adding features.
              </p>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
                Good products go unseen
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                A product shouldn&apos;t fail because its maker never had a clear plan to tell people about it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guide: empathy and authority (every number below is computed from the repo) */}
      <section className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-brand-400">Why trust this playbook</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-white text-balance">
                We launch our own products the same way, in public.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                LaunchWeek is made by Data Advantage. We publish the stage of {da.projects} of our own products on
                a public pipeline, using the same {stageCount}-stage framework. {da.launched} of them are at the
                launch stage. You can open each one and see where it stands.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/pipeline"
                className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-200"
              >
                See the pipeline →
              </Link>
              <Link
                href="/framework"
                className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500"
              >
                Read the framework
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Plan */}
      <section id="days" className="mx-auto max-w-6xl px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            The plan: {dayCount} days, one step at a time
          </h2>
          <ol className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
            <li className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="font-semibold text-slate-900">1. Position.</span> Decide who it&apos;s for, what it
              costs and what you say.
            </li>
            <li className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="font-semibold text-slate-900">2. Get in front of people.</span> Content,
              distribution and a path from visitor to customer.
            </li>
            <li className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="font-semibold text-slate-900">3. Launch, then keep it running.</span> A coordinated
              launch, then agents that handle the repeat work.
            </li>
          </ol>
        </div>

        <div className="grid gap-4">
          {SECTIONS.map((s) => {
            const topicCount = getSectionTopics(s.slug).length;
            return (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="card-hover group relative rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-slate-900 font-heading text-lg font-bold text-white">
                    {String(s.day).padStart(2, "0")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="font-heading text-lg font-semibold text-slate-900 group-hover:text-brand-600 transition-colors">
                        {s.label}
                      </h3>
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                        {topicCount} guides
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {DAY_SUMMARY[s.day] ?? s.label}
                    </p>
                  </div>
                  <div className="hidden sm:block flex-shrink-0 text-slate-300 group-hover:text-brand-400 transition-colors">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Call to action: direct (Day 1) and transitional (templates) */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8 pb-16">
        <div className="rounded-2xl bg-slate-900 p-8 sm:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                Keep it running with {templateCount} agent templates
              </h2>
              <p className="mt-2 max-w-lg text-slate-400">
                Markdown files that give your AI agents the context they need to keep writing, posting and answering
                customers after launch. Fill them in by hand, or let Claude draft them from a short form.
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-col gap-3 sm:items-end">
              <Link
                href={`/${firstSection.slug}`}
                className="inline-flex min-h-11 items-center rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
              >
                Start {firstSection.label} →
              </Link>
              <Link href="/templates" className="text-sm font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline">
                Browse the templates
              </Link>
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-5">
            {TEMPLATES.map((t) => (
              <Link
                key={t.slug}
                href={`/templates/${t.slug}`}
                className="rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-center transition hover:border-brand-500/50 hover:bg-slate-800"
              >
                <span className="block font-mono text-sm font-medium text-slate-200">{t.slug.toUpperCase()}.md</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stakes and success */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-heading text-lg font-semibold text-slate-900 mb-4">If you skip the launch plan</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-red-500" aria-hidden="true">✕</span>Launch day comes and goes, and nobody hears about it.</li>
              <li className="flex items-start gap-2"><span className="text-red-500" aria-hidden="true">✕</span>You jump between tutorials with no order to follow.</li>
              <li className="flex items-start gap-2"><span className="text-red-500" aria-hidden="true">✕</span>You drift back to building features nobody asked for.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-brand-500/30 bg-brand-50/5 p-6 sm:p-8">
            <h2 className="font-heading text-lg font-semibold text-slate-900 mb-4">When you work the plan</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-brand-600" aria-hidden="true">✓</span>Your product is in front of the people it&apos;s for.</li>
              <li className="flex items-start gap-2"><span className="text-brand-600" aria-hidden="true">✓</span>You have a weekly marketing routine, not a one-day burst.</li>
              <li className="flex items-start gap-2"><span className="text-brand-600" aria-hidden="true">✓</span>Agents handle the repeat work while you keep improving the product.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* The stack Data Advantage uses */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8 pb-16">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-xl font-semibold text-slate-900">The stack Data Advantage uses</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Guides mention tools by job, so use what fits you. If you want to know what we build on today, this is
            it. We are moving our own sites onto it, this one included.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((item) => (
              <div key={item.name}>
                <dt className="text-sm font-semibold text-slate-900">{item.name}</dt>
                <dd className="text-sm text-slate-600">{item.role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Cluster: same story on all three sites */}
      <section className="mx-auto max-w-6xl px-6 lg:px-8 pb-16">
        <h2 className="font-heading text-xl font-semibold text-slate-900">Three free sites, one path</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[CLUSTER.vibereference, CLUSTER.vibeweek].map((site) => (
            <a
              key={site.name}
              href={site.url}
              className="card-hover rounded-xl border border-slate-200 bg-white p-6"
            >
              <span className="block font-heading text-base font-semibold text-slate-900">{site.name}</span>
              <span className="mt-1 block text-sm text-slate-600">{site.job}.</span>
            </a>
          ))}
          <div className="rounded-xl border border-brand-500/40 bg-brand-50/10 p-6">
            <span className="block font-heading text-base font-semibold text-slate-900">
              {CLUSTER.launchweek.name} <span className="text-xs font-medium text-brand-700">(you are here)</span>
            </span>
            <span className="mt-1 block text-sm text-slate-600">{CLUSTER.launchweek.job}.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
