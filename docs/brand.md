# LaunchWeek brand guide

Inferred from the live site and the repo on 2026-12-13. Needs Michael's confirmation (PRD-01). Until confirmed, treat this as the description of what ships, not a final brand decision.

No Claude Design System artifact exists for LaunchWeek yet (PRD-09, see `excellence/tasks.md`). When it is made, link it here and in `AGENTS.md`.

## Colors

Source: `tailwind.config.ts` (`theme.extend.colors.brand`) and `app/globals.css`.

| Token | Hex | Use |
|---|---|---|
| brand-50 | #fff7ed | badge backgrounds |
| brand-100 | #ffedd5 | |
| brand-200 | #fed7aa | |
| brand-300 | #fdba74 | text selection, focus rings on dark |
| brand-400 | #fb923c | eyebrow text on dark hero |
| brand-500 | #f97316 | primary buttons, the ".ai" in the wordmark |
| brand-600 | #ea580c | button hover, links |
| brand-700 | #c2410c | badge text |
| brand-800 | #9a3412 | |
| brand-900 | #7c2d12 | selection text |

Neutrals are Tailwind `slate` (page background `slate-50`, body text `slate-900`, dark hero `#0f172a` to `#1e293b` gradient). The orange is Tailwind's `orange` scale.

## Fonts

Loaded with `next/font/google` in `app/layout.tsx`:

- **Lexend** for headings (`--font-lexend`, Tailwind `font-heading`).
- **Inter** for body text (`--font-inter`, Tailwind `font-sans`).

## Logo and icons

- Wordmark: text "LaunchWeek" in Lexend bold with ".ai" in brand-500 (header and footer in `app/layout.tsx`).
- `public/logo.svg`, `public/icon.svg` (black and white, swaps with color scheme), `public/icon-light-32x32.png`, `public/icon-dark-32x32.png`, `public/apple-icon.png`.
- `public/placeholder-*` files are template leftovers, not brand assets.

## Voice

Plain, warm and direct. Founder to founder. Short sentences. No hype, no unsourced numbers, no em dashes in new copy.
