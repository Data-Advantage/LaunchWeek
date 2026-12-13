# LaunchWeek.ai

Launch your product and keep it running. A free 5-day go-to-market playbook, plus agent templates that keep marketing going after launch day.

- Live site: https://www.launchweek.ai
- Made by Data Advantage LLC ([buildadataadvantage.com](https://www.buildadataadvantage.com))

## Who it's for

Founders who have built a product (often with AI coding tools) and now need customers, and founders who want AI agents to keep their marketing running after launch. See [`docs/icp.md`](docs/icp.md).

## The three sites

| Site | Job |
|---|---|
| [VibeReference](https://www.vibereference.com) | Choose the workflow and tools |
| [VibeWeek](https://www.vibeweek.ai) | Build your product in 5 days |
| **LaunchWeek** (this repo) | Launch it and keep it running |

## What's here

- `content/1-position` to `content/5-launch`: the guides, one folder per day. The site counts them at build time.
- `content/templates/`: the five agent templates (COMPANY, MARKETING, CONTENT, OUTREACH, SUPPORT). `/templates` can draft them with Claude.
- `content/users/*.json`: the public pipeline seed (`/pipeline`, `/gallery`, `/u/[slug]`, `/api/v1/*`). `dataadvantage.json` is Data Advantage's own products.
- `app/`: the Next.js site. `/policy` and `/terms` are the legal pages. `/llms.txt` is built from the content.
- `docs/`: ICPs, brandscript, brand guide and older planning docs.
- `excellence/`: the latest audit against the Data Advantage playbook and the task list that follows from it.

## What lives elsewhere

- The VibeReference and VibeWeek sites: `Data-Advantage/VibeReference` and `Data-Advantage/VibeWeek`.
- The standard this repo is held to: [Data-Advantage/playbook](https://github.com/Data-Advantage/playbook).
- Hosting: Vercel today (team `dataadvantage`), with DNS on Cloudflare. A move to Cloudflare Workers is in progress and is handled outside this content work.

## The stack Data Advantage uses

New Data Advantage products build on Cloudflare (Workers with static assets, DNS, R2, Email Sending), Convex for data and server functions, Clerk for sign-in, Stripe for billing, Astro for content and marketing sites, and Claude Code as the AI coding agent. This site is still Next.js 16 on Vercel while it moves.

## Run it locally

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
pnpm lint
```

`ANTHROPIC_API_KEY` is needed only for the template drafting tool (`/api/customize`).

## Contributing

Read [`AGENTS.md`](AGENTS.md) first. Copy starts from the ICPs and brandscript, and every claim needs a source.
