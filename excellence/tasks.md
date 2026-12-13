# LaunchWeek tasks from the 2026-12-13 audit

Source: `excellence/status.json` (round 1, da-excellence 1.4.0). This lists what is still open **after** the content PR on branch `content/playbook-2026-12-13` merges. That PR closes LEG-01, SEO-13, PRD-01 (pending Michael's confirmation), SEO-05, SEO-06, DOC-01, DOC-02, AIX-02 and CLD-08, and partly fixes SEO-03, SEO-07, SEO-08 and SEO-10 (what remains of those is below). Re-audit after merge to confirm each one live.

Unknown results start with: try the agent's own browser, Michael's Edge (Data Advantage profile) and the connectors (Cloudflare, Vercel, GitHub) before anything else (WRK-03).

## P0

- [ ] **P0 · SEC-04 · Check MFA on the GitHub org, Vercel and Cloudflare accounts**
  - Do: read `two_factor_requirement_enabled` for the Data-Advantage org (needs an org-scoped token, this session was repo-scoped) and the security pages for Vercel and Cloudflare in Edge.
  - Done when: each admin account shows MFA on, or a task for Michael lists the ones that don't. (SEC-04 Check)
  - Owner: agent to check; Michael to turn on MFA where missing (account security)
  - Effort: S

## P1: fixes

- [ ] **P1 · ENG-01 / ENG-02 · Finish the move to Cloudflare Workers and write the dated plan**
  - Do: the hosting migration already in progress. Record it in `docs/decisions/` (what moves, target date, blocker), then cut DNS (apex A 216.150.1.1 and www CNAME to Vercel today) to the Worker, remove `@vercel/analytics` and the Vercel project.
  - Done when: DNS points at the Cloudflare Worker, no `@vercel/*` in the repo, no live Vercel project for launchweek.ai. (ENG-01, ENG-02 Checks)
  - Owner: agent (the separate hosting session)
  - Effort: L
- [ ] **P1 · SEO-11 · Replace Vercel Web Analytics with Cloudflare Web Analytics and define conversions**
  - Do: add the Cloudflare Web Analytics beacon as part of the move; list conversions in `docs/operations.md` (Start Day 1 clicks, template drafts created, templates page visits). Update `/policy` the same day.
  - Done when: the beacon is in the live HTML and conversions are documented. (SEO-11 Check)
  - Owner: agent
  - Effort: S
  - Depends on: ENG-02
- [ ] **P1 · SEO-10 · Remove or source the remaining unsourced claims**
  - Do: the home page is fixed in this PR. Still open: launch metrics in `content/users/dataadvantage.json` shown on `/gallery` and project pages ("Paying users: Growing", "Active decks: Growing", "Cocktails: Growing", "Recipes: 185+", "Models tracked: 100+", "Free guides: 145+", "Articles: 150+"); the `about` claim that every product is "run end-to-end by a team of specialized AI agents"; `/pipeline` copy "Each tile updates as its owner agent advances a stage" (last seed refresh commit was 2026-09-14); "Pixola, a fictional AI image tool" on `/templates` while Pixola is a real Data Advantage product. Source each from the product's own data or cut it.
  - Done when: every number and claim on /gallery, /pipeline, /u/* and /templates has a source or is computed. (SEO-10 Check)
  - Owner: agent
  - Effort: M
- [ ] **P1 · SEO-03 · Fix broken links site-wide and add a link check**
  - Do: this PR fixes the 404 links in `/llms.txt`. Run a crawl (`npx linkinator https://www.launchweek.ai --recurse`) or the Ahrefs site audit (digest reported 517 broken links), fix internal links in guides (many guides link `README.md` paths), and add the check to CI.
  - Done when: no internal link returns 404 or 5xx and every sitemap URL returns 200. (SEO-03 Check)
  - Owner: agent
  - Effort: M
  - Depends on: ENG-06
- [ ] **P1 · ENG-03 · Pin Node and record versions**
  - Do: add `.nvmrc` and `engines` and `packageManager` to package.json, pin `next-themes` (or remove it: nothing renders it after this PR), plan the Tailwind 4 upgrade.
  - Done when: Node is pinned, `pnpm outdated` shows no major behind on core packages, AGENTS.md versions match. (ENG-03 Check)
  - Owner: agent (package.json is owned by the hosting session until the move lands)
  - Effort: M
- [ ] **P1 · ENG-06 · Add CI with typecheck and lint, and stop ignoring type errors**
  - Do: add a PR workflow running `tsc --noEmit` and `pnpm lint`; remove `typescript.ignoreBuildErrors` from `next.config.mjs` once clean; make the checks required.
  - Done when: CI runs on every PR, main is green, the checks are required. (ENG-06 Check)
  - Owner: agent
  - Effort: M
- [ ] **P1 · ENG-07 · Validate the pipeline seed in CI**
  - Do: add `scripts/validate-seed.mjs` checking `content/users/*.json` against `lib/launchweek-types.ts` (stage 1 to 9, variant, ISO dates, unique slugs, stageHistory ending at the current stage, launch present only at stage 9), and flag `revisitAt` dates in the past (three today: launchweek 2026-06-15, metricgen 2026-06-20, kirklandnewborn 2026-09-01).
  - Done when: the script runs in CI and fails on a bad seed. (ENG-07 Check)
  - Owner: agent
  - Effort: S
  - Depends on: ENG-06
- [ ] **P1 · SEC-08 · Protect the public template drafting endpoint**
  - Do: `/api/customize` spends Data Advantage's Anthropic key with only an in-memory limiter. Add Turnstile to the form and a platform rate limit (Workers rate limiting binding after the move), and cap input size.
  - Done when: requests without a valid Turnstile token are refused and a burst from one IP is limited across instances. (SEC-08 Check)
  - Owner: agent
  - Effort: M
- [ ] **P1 · SEC-05 · Add dependency updates and an audit step**
  - Do: add `.github/dependabot.yml` and a `pnpm audit --audit-level high` CI step.
  - Done when: both exist and the audit step is green. (SEC-05 Check)
  - Owner: agent
  - Effort: S
- [ ] **P1 · SEC-03 / DOC-04 / OBS-02 / OBS-03 · Write docs/operations.md**
  - Do: domains and hosting (from Cloudflare DNS), environments, secrets by name (`ANTHROPIC_API_KEY`, its owner and scope), deploy and rollback steps, the uptime monitor, and a cost register (hosting, Anthropic usage, domain renewal date).
  - Done when: the file exists and matches DNS, Vercel or Cloudflare, and billing. (DOC-04, SEC-03, OBS-02, OBS-03 Checks)
  - Owner: agent
  - Effort: M
- [ ] **P1 · OBS-02 · Add an uptime monitor for www.launchweek.ai**
  - Do: create a monitor (Cloudflare health check or the portfolio's monitor) and list it in `docs/operations.md`.
  - Done when: the monitor exists and alerts. (OBS-02 Check)
  - Owner: agent
  - Effort: S
- [ ] **P1 · DEP-03 · Document one-step rollback**
  - Do: write the rollback command in `docs/operations.md` (Vercel instant rollback today, `wrangler rollback` after the move).
  - Done when: the command is documented and tried once. (DEP-03 Check)
  - Owner: agent
  - Effort: S
- [ ] **P1 · PRD-09 · Create the Claude design system for LaunchWeek**
  - Do: create a Design System artifact from the claude.ai Design System type, named for the project. Fill it from `docs/brand.md`, the Tailwind theme, the fonts loaded (Lexend, Inter) and the live components. Link it from AGENTS.md and `docs/brand.md`.
  - Done when: the artifact exists, its tokens match the live CSS and brand guide, and AGENTS.md links it. (PRD-09 Check)
  - Owner: agent
  - Effort: M
  - Depends on: PRD-01 confirmation
- [ ] **P1 · PRD-01 · Get the brand guide confirmed**
  - Do: `docs/brand.md` (added in this PR) is inferred from the live site. Ask Michael once to confirm the orange palette and Lexend/Inter.
  - Done when: `docs/brand.md` says confirmed with a date. (PRD-01 Check)
  - Owner: Michael (direction decision under WRK-04)
  - Effort: S
- [ ] **P1 · SEO-13 · Confirm the ICPs and apply the brandscript to the other pages**
  - Do: Michael confirms `docs/icp.md` once. Then bring `/templates`, `/framework` and `/pipeline` intros in line with `docs/brandscript.md`, and replace the "their words" lines with real Search Console queries.
  - Done when: ICPs are confirmed and those pages follow the brandscript. (SEO-13 Check)
  - Owner: agent (Michael confirms the ICPs)
  - Effort: M
- [ ] **P1 · AIX-04 · Check the seed refresh routines for stop points**
  - Do: find the gallery-refresh and pipeline-sweep routines (Paperclip) and confirm they stop before anything that publishes beyond a seed commit.
  - Done when: the runbooks are found and have marked stop points, or a task fixes them. (AIX-04 Check)
  - Owner: agent
  - Effort: S

## P1: get access and check

- [ ] **P1 · PRD-05 / PRD-06 · Run Lighthouse mobile on key pages** (PageSpeed API quota was exhausted on 2026-12-13): `/`, `/position`, `/position/pricing-strategy`, `/templates`. Done when LCP, INP or TBT, CLS and accessibility score are recorded. Owner: agent. Effort: S.
- [ ] **P1 · PRD-07 · Check key pages at 375 px** with Playwright or the browser. Done when no horizontal scroll and tap targets of 44 px or more. Owner: agent. Effort: S.
- [ ] **P1 · SEO-01 · Confirm launchweek.ai in Search Console and Ahrefs** (a google-site-verification TXT record exists). Done when both list the domain and the weekly digest covers it. Owner: agent. Effort: S.
- [ ] **P1 · DEP-05 · Read branch protection on main** (403 for this session). Done when required checks are listed, or set once CI exists. Owner: agent. Effort: S.
- [ ] **P1 · OBS-01 · Confirm errors are captured and someone sees them** (Vercel today, Workers observability after the move). Owner: agent. Effort: S.
- [ ] **P1 · WRK-03 / WRK-04 / WRK-05 / WRK-09 · Review LaunchWeek's recent tasks and reports** in Paperclip and Duet (for example DAT-2237, DAT-2267 in PRODUCT.md) for handed-back steps, answerable questions and dropped problems. Owner: agent. Effort: S.
- [ ] **P1 · CLD-03 / CLD-06 / CLD-10 / TLK-01 / TLK-03 · Portfolio-level checks** for this repo's sessions and messages. Owner: agent (excellence-portfolio). Effort: S.

## P2

- [ ] **P2 · ENG-04 · Decide Astro for LaunchWeek or record the exception.** The site is Next.js with API routes (`/api/v1/*`, `/api/customize`). Write the decision in `docs/decisions/` during the Cloudflare move. Owner: agent. Effort: S.
- [ ] **P2 · SEO-08 · Add Ask AI links (ChatGPT, Claude, Perplexity; no Mistral) to guide pages.** `/llms.txt` is fixed in this PR. Owner: agent. Effort: S.
- [ ] **P2 · SEO-07 · Run the Ahrefs orphan report.** The sitemap now lists /pipeline, /gallery, /framework, /u/* and /policy, /terms. Owner: agent. Effort: S.
- [ ] **P2 · SEO-12 · Write docs/launch.md** for promoting LaunchWeek itself, with channels ranked and drafts for Show HN, Indie Hackers, X and LinkedIn, each naming its ICP. Owner: agent. Effort: M.
- [ ] **P2 · DOC-03 · Start docs/decisions/** with the hosting move and the "v1 is static seed data" decision from PRODUCT.md. Owner: agent. Effort: S.
- [ ] **P2 · AIX-05 · Turn the weekly gallery refresh into a repo skill** in `.agents/skills/`. Owner: agent. Effort: S.
- [ ] **P2 · DEP-07 · Add a post-deploy smoke check** (curl `/`, `/position`, `/llms.txt`, `/policy`). Owner: agent. Effort: S.
- [ ] **P2 · PRD-03, DOC-06, OBS-04, WRK-06..08, CLD-01/02/04/05/07, TLK-02/04/05 · Get access and check** (not checkable from the repo). Owner: agent. Effort: S.

## Content follow-ups (not standards, found during the audit)

- [ ] **Update guides that still teach the old stack.** 17 guide files name Vercel, Supabase or Resend as infrastructure (37 mention any of Vercel, Supabase, Resend, Netlify or Firebase, many only as company examples). This PR fixed `5-launch/launch-checklist.md` and `5-launch/waitlist-launch.md`. Still to review, for example: `5-launch/behind-the-scenes.md` (describes Data Advantage deploying on Vercel), `5-launch/burn-rate-runway-management.md`, `1-position/ai-product-positioning.md` (Vercel AI Gateway), `4-convert/analytics-setup.md`, `4-convert/stripe-payments.md`, `2-content/documentation-strategy.md`, `demo-agent-company/COMPANY.md` ("hosted on Vercel"). Present the stack as "the stack Data Advantage uses". Owner: agent. Effort: M.
- [ ] **Decide the license.** The old README and footer said "Open source. Fork it", but the repo has no LICENSE file. This PR removed the "open source" claim. Michael decides whether to add a license (WRK-04). Owner: Michael. Effort: S.
- [ ] **Pipeline seed vs the portfolio list** (`playbook/.../excellence-portfolio/references/projects.md`, Dec 12 2026). No seed entry was added or retired in this PR, because adding one needs a stage and history that only the product's own records can give.
  - In projects.md but not in the seed: OPF (openpresentation.org, opf.gallery), openpresentation.com platform, ReDesign (re-design.app), unicodelibrary (unicodelibrary.com), ListeningPrayer (listeningprayer.app), bullmoosestudio (bullmoosestudio.com). buildadataadvantage.com (the company site) and the client projects (Eidon, SSK, Pike Growth, StoryBrand) should stay out of a public product pipeline.
  - In the seed but not as its own row in projects.md: none. All 19 map to a row (pptx-dev and pptx-gallery under pptx.dev; vibeweek, vibereference, launchweek under the vibereference cluster; sarahsrecipes, dannysdrinks, biblebuddies under the small apps with Zack).
  - To check: Kirkland Newborn is described in the seed as vertical SaaS ("Practice management app for newborn photographers"), while the playbook lists kirklandnewborn.com as a family and partner site run by Data Advantage. Decide whether it belongs on the public pipeline and fix its tagline. pptx.dev has a planned redirect to openpresentation.com (playbook SEO-06 evidence); update its seed entry when that ships.
  - Owner: agent, with stages taken from each product's own repo and Michael deciding on Kirkland Newborn. Effort: M.
- [ ] **Remove internal ticket ids from public seed text.** `stageStatusReason` fields shown on project pages cite internal DAT-* ids and board gates. Rewrite them in plain words. Owner: agent. Effort: S.
- [ ] **Open or drop the directory waitlist.** PRODUCT.md lists a directory waitlist as a priority, but none exists. The old "Join the waitlist" link pointed to the home page; this PR replaced it with honest copy. Owner: Michael (product direction). Effort: S.
