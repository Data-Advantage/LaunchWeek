# AGENTS.md: LaunchWeek.ai

Read this before changing anything in this repo. `CLAUDE.md` points here.

## What this is

launchweek.ai: a free 5-day go-to-market playbook (guides in `content/`), five agent templates, and a public pipeline of Data Advantage's own products (`content/users/*.json`). Operated by Data Advantage LLC. Part of a three-site cluster with one story:

- VibeReference: choose the workflow and tools.
- VibeWeek: build your product in 5 days.
- LaunchWeek: launch it and keep it running.

**Project type** (Data Advantage playbook): `site`.

## Standard

This repo is held to the Data Advantage Standard of Excellence: https://github.com/Data-Advantage/playbook (plugin `da-excellence`). The latest audit is in `excellence/` (`audit-*.md`, `status.json`, `tasks.md`).

## Stack versions (DO NOT DOWNGRADE)

From `package.json`:

- next 16.2.6 (App Router)
- react 19.2.6, react-dom 19.2.6
- typescript ^5
- tailwindcss ^3.4.17 (with tailwindcss-animate, @tailwindcss/typography)
- @anthropic-ai/sdk ^0.80.0 (template drafting at `/api/customize`)
- gray-matter, remark, remark-gfm, remark-html (markdown content)
- pnpm with `pnpm-lock.yaml`

Hosting today: Vercel (team `dataadvantage`), DNS on Cloudflare. A move to Cloudflare Workers is in progress in separate work; don't change `package.json`, lockfiles, `next.config.*`, `vercel.json`, wrangler config, workflows or analytics wiring as part of content changes.

The stack Data Advantage builds new products on: Cloudflare (Workers with static assets, DNS, R2, Email Sending), Convex, Clerk, Stripe, Astro for content and marketing sites, Claude Code. Describe it as "the stack Data Advantage uses", not as the best or fastest.

## Commands

```bash
pnpm install
pnpm dev      # local dev server
pnpm build    # production build (NODE_ENV=production next build)
pnpm lint     # eslint
```

There is no validate script or test suite yet (see `excellence/tasks.md`, ENG-06 and ENG-07). The PR preview build is the build check.

## Where things are

- `app/page.tsx`: home page, written from `docs/brandscript.md`.
- `app/[section]/[topic]`: guide pages (Article JSON-LD). `app/layout.tsx`: Organization and WebSite JSON-LD, footer.
- `app/policy`, `app/terms`: legal pages. `app/privacy` redirects to `/policy`.
- `app/llms.txt/route.ts`: llms.txt built from content. `app/sitemap.ts`, `app/robots.ts`.
- `lib/site-stats.ts`: every count shown in copy. `lib/launchweek-data.ts`: reads the pipeline seed.
- `docs/icp.md`, `docs/brandscript.md`, `docs/brand.md`.

## Hard rules

- Agents deploy and merge. Merging to `main` deploys production. Merge finished, green, non-draft PRs yourself; never hand Michael a deploy or devops step he doesn't have to do (passwords, payments, terms, new accounts, signatures are his).
- Copy starts from `docs/icp.md` and `docs/brandscript.md`. If who the site is for changes, update those first.
- No unsourced claims: no statistic, ranking, customer or result claim without a source the page links or the repo records. No superlatives like "best" or "battle-tested".
- Counts in copy are computed from repo content (`lib/site-stats.ts`), never typed in.
- Don't invent stages, launch status or metrics in `content/users/*.json`. Change the seed only from a verifiable source and say what changed in the PR.
- Legal pages stay at `/policy` and `/terms`, in plain words, naming Data Advantage LLC.
- Plain, warm, direct writing. No em dashes in new copy.
- Brand: follow `docs/brand.md` (orange `brand-*` scale, Lexend headings, Inter body).
