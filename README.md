# Portfolio — Aishwary Shah

Personal site for Aishwary Shah, Technical Lead and Backend Architect. One page,
statically rendered, built from a typed copy of the resume.

- **Live:** https://aishwaryshah.vercel.app
- **Resume:** [`public/Aishwary_Shah_Tech_Lead.pdf`](public/Aishwary_Shah_Tech_Lead.pdf)

## Stack

| Concern    | Choice                                                        |
| ---------- | ------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)                            |
| UI         | React 19 with the React Compiler                              |
| Language   | TypeScript 5.9, `strict`                                      |
| Runtime    | Node 24 LTS; scripts run TypeScript natively, no build step   |
| Styling    | Tailwind CSS 4 — CSS-first config, no `tailwind.config.js`    |
| Type       | Archivo, Instrument Serif, Inter, Geist Mono via `next/font`  |
| 3D         | three.js, imported dynamically below the fold                 |
| Lint       | ESLint 10 flat config, `next/core-web-vitals` + SonarJS rules |
| Formatting | Prettier with the Tailwind class-sorting plugin               |

## Design

The page is set like an editorial magazine rather than a dashboard. A deep
coffee ground (`#1e140d`) carries the whole page, cream (`#f6efe6`) is the ink
and the photographic bands, chilli red (`#c8102e`) fills the buttons, and a
lighter flame (`#e5566a`) carries small accents — chapter numerals, links, the
hover state — so they clear 4.5:1 on coffee. Archivo sets the headlines, Instrument Serif
italic carries the one emphasised word inside each of them, Inter is the body
face and Geist Mono every label, date and count.

Photography lives in `public/images` — a laptop-led hero, a monitor macro for
the Architecture chapter, a workspace still for About and a dusk city for
Contact — all in the same warm grade so the page has one light source.

The Architecture chapter closes on a three.js diagram: the four platform layers
as an exploded stack of planes, each system placed on the plane it belongs to.
It tilts with the pointer and separates as it scrolls, and holds still under
`prefers-reduced-motion`. three.js is fetched only once the figure nears the
viewport, and the render loop is cancelled when it leaves, so it is never part
of the initial load. The layer index under the canvas is the real content, so
nothing depends on WebGL.

## Getting started

Node 24 (current LTS) or newer. Next.js 16 needs 20.9, but Node 20 is past
end-of-life. The project is `"type": "module"`, so `scripts/build-icons.ts` is
executed by Node's native type stripping — `npm run icons` needs no runner,
transpile step or `tsx`.

```bash
npm ci
```

```bash
npm run dev
```

The site is served at http://localhost:3000.

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Development server with Turbopack              |
| `npm run build`        | Production build                               |
| `npm start`            | Serve the production build                     |
| `npm run typecheck`    | `tsc --noEmit`                                 |
| `npm run lint`         | ESLint; **warnings fail** (`--max-warnings=0`) |
| `npm run lint:fix`     | ESLint with autofix                            |
| `npm run format`       | Write Prettier formatting                      |
| `npm run format:check` | Check formatting without writing               |
| `npm run icons`        | Regenerate every favicon and app icon          |
| `npm run verify`       | All four gates in the order CI runs them       |

Run `npm run verify` before pushing — it is exactly what
[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs.

## Editing the content

Nothing about the resume lives in a component. Every string, date and technology
is in `src/data`, typed by [`src/types/resume.ts`](src/types/resume.ts):

| File                       | Contents                                       |
| -------------------------- | ---------------------------------------------- |
| `src/data/profile.ts`      | Name, title, summary, contact details, links   |
| `src/data/experience.ts`   | Roles, dates, responsibilities, stack per role |
| `src/data/skills.ts`       | Skill groups and their icons                   |
| `src/data/architecture.ts` | The systems-design highlights                  |
| `src/data/achievements.ts` | Metrics and recognition                        |
| `src/data/education.ts`    | Degrees and certifications                     |

To update the site, edit a data file. The types make an incomplete entry a
build failure rather than a blank space on the page.

## Layout

```
src/
├─ app/          Route, metadata, and the generated OG image
│  ├─ page.tsx           the single page — composes the sections
│  ├─ layout.tsx         shell, fonts, JSON-LD
│  ├─ globals.css        Tailwind theme + component layer
│  ├─ opengraph-image.tsx  social card, rendered at build time
│  └─ manifest.ts, robots.ts, sitemap.ts
├─ components/
│  ├─ layout/    Navbar, MobileNav, Footer, SkipLink, Marquee
│  ├─ sections/  One component per resume section
│  └─ ui/        Section chapter frame, ChapterBanner and Tag
├─ data/         The resume, as typed data
├─ hooks/        Client-only hooks
├─ lib/          Tenure maths, structured data, `cn`
└─ types/        Shared resume types
```

## Notable decisions

**Server Components by default.** Only a few leaves are client components — the
mobile menu, the typed role line, the copy buttons, the stat counters and the 3D
platform diagram. Scroll reveals, the reading-progress bar and the expandable
role details are all native CSS and HTML, so they cost no JavaScript.

**Tenure is computed, not written down.** `src/lib/tenure.ts` derives years of
experience from a start date, so the numbers never go stale. The page sets
`revalidate = 86_400` so a long-lived deployment recomputes them daily.

**One palette, no switch.** The page is always the coffee ground, and
`color-scheme: dark` is declared so every `light-dark()` token resolves to its
cream-on-dark value. There is no stored preference, no pre-paint script and no
toggle, so the first frame is the final frame.

**Modern CSS over JavaScript.** Scroll-driven animations
(`animation-timeline`), `light-dark()`, `interpolate-size`,
`::details-content`, `@starting-style`, `clip-path` and `color-mix()` do work
that would otherwise need a library. Each is behind a `@supports` check or
degrades to a static style.

**Motion is opt-out-aware.** Every animation is disabled under
`prefers-reduced-motion: reduce`, in CSS and in the typewriter hook.

**Scripts are TypeScript, run by Node.** `scripts/build-icons.ts` is erased and
executed directly by Node 24's stable type stripping, so the one build-time
script needs no bundler, watcher or `tsx`. Only erasable syntax is used, and
`npm run typecheck` still checks it with the rest of the project.

## Accessibility

Built to WCAG 2.2 AA: a skip link as the first focusable element, one `<h1>` and
an unbroken heading order, 44×44 minimum touch targets, visible
`:focus-visible` rings, live regions on the copy buttons, and no horizontal
overflow from 320px up. Verified by hand at 320, 375, 768 and 1440px — not by an
automated audit.

## Quality gates

`npm run lint` fails on warnings, not just errors, so nothing accumulates.
Alongside `next/core-web-vitals`, [`eslint.config.mjs`](eslint.config.mjs) runs
`eslint-plugin-sonarjs` — SonarQube's JavaScript and TypeScript rules — for
bug-detection and complexity checks that the Next.js config does not cover.

## Deployment

Every route is static, so the build output is a set of prerendered files. Push to
`master`; Vercel builds with `npm run build`.

One optional environment variable: set `NEXT_PUBLIC_SITE_URL` to override the
origin used in metadata, the sitemap and the structured data. Without it the
production URL in `src/data/profile.ts` is used, which is correct for production
and slightly wrong for preview deployments.
