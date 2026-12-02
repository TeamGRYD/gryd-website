# gryd.wtf

Source for [gryd.wtf](https://www.gryd.wtf), the website of **GRYD** (formerly Edgetributor SubDAO): a collective of Web3 builders, curators and educators from India.

The site is static, built with [Astro 7](https://astro.build) and Tailwind CSS 4. Every project, curation and event on it links to a primary source, such as an on-chain referendum, a GitHub repository or an event page.

## Getting started
Requires Node 22.12 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build to `dist/` and generate the Pagefind search index |
| `npm run preview` | Serve the built site locally |
| `npm run check` | Type-check the project |
| `npm run placeholders` | List content that is still waiting for details (`PLACEHOLDERS=fail` exits 1 if any remain) |
| `npm run import:events` | Import new GRYD events from the public Luma calendar (never overwrites existing files) |
| `node scripts/icons.mjs` | Regenerate the favicon and touch icons from `public/favicon.svg` |

## Content
All content is Markdown with typed frontmatter, validated in `src/content.config.ts`.

| Folder | What it holds |
|---|---|
| `src/content/projects/` | Builders: tools built with ecosystems, tools we maintain, and our own products |
| `src/content/curations/` | Business curations, each with an outcome (passed, completed, rejected or not submitted) |
| `src/content/events/` | Events. Only events with `highlight: true` get their own page; the rest link to Luma |
| `src/content/posts/` | Blog posts (`.md` or `.mdx`) |
| `src/content/acknowledgments.json` | Mentions from independent sources |

Every project, curation and event needs at least one `sources` entry, and the build fails without one. Sources are shown on each page under **Proof**.

### Pending details
Some details are still being confirmed. They live in `src/data/placeholders.ts`. To fill one, set its `value`, which can contain simple HTML such as links. Until a value is set:
- production shows the entry's fallback text, or hides that part of the page;
- in dev, open any page with `?ph` to see where the missing details go.

Two entries switch features on:
- **PH-23** is the form endpoint (for example a Formspree URL). Until it is set, the Contribute and Delegate pages ask visitors to message [@TeamGRYD](https://x.com/TeamGRYD) on X instead of showing a form.
- **PH-14** un-hides the Rarible curation. Also fill in `src/content/curations/rarible.md`.

## Pages for AI agents
Every page also has a Markdown copy: add `.md` to the path, for example `/builders.md`. After each build, `src/integrations/agent-markdown.mjs` generates these copies along with `llms.txt` and `llms-full.txt`. `AGENTS.md`, the `/data/*.json` endpoints, the RSS and JSON feeds and `robots.txt` are generated from `src/pages/`. The site's **Agents** tab lists them all.

## Deploy
| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output folder | `dist` |
| Node | 22.12 or later |

- **Cloudflare Pages / Netlify** read `public/_headers` (caching, security headers, Markdown content type) and `public/_redirects` (old gryd.wtf paths).
- **Vercel** reads the same redirects from `vercel.json`.

After the first deploy, submit `https://www.gryd.wtf/sitemap-index.xml` to Google Search Console and Bing Webmaster Tools.

## Design
The site is laid out as a set of engineering drawings:
- each section is a numbered sheet with hairline cell grids;
- the footer is a drawing title block;
- a CAD-style status bar holds the Visual/Agents tabs and the theme switch.

| Component | What it does |
|---|---|
| `Wordmark` | The GRYD logo drawn on a 23×7 cell grid; it assembles on load |
| `Iso` | Isometric line drawings built from boxes; their strokes draw in on scroll |
| `OrbitMap` | Diagram of the ecosystems we've built or taught in |
| `Stamp` | Outcome stamps for curations |
| `FieldLog` | The events table |
| `SheetHead` / `TitleBlock` / `StatusBar` | Section headers, footer and status bar |

- **Type:** Archivo (variable width and weight) for text, an italic serif for emphasis and a monospace for labels. All three are subset and self-hosted in `public/fonts/`.
- **Colour:** two themes, a dark "film" (the default) and a light "paper", each with a lilac accent and a red for annotations and failed outcomes.
- **Motion:** CSS scroll-driven animations only. Browsers without support get a static page, and `prefers-reduced-motion` turns all motion off. `animation-timeline` sits in separate rules on purpose: the CSS minifier would otherwise fold it into the `animation` shorthand, and Chrome then drops the animation.

## Performance
Lighthouse on mobile scores 99–100 for Performance and 100 for Accessibility, Best Practices and SEO across the main templates. LCP is about 1.5–1.8 s on simulated slow 4G, and CLS is 0.

## Contributing
Found a mistake or a broken source link? Open an issue or a pull request, or message [@TeamGRYD](https://x.com/TeamGRYD) on X.
