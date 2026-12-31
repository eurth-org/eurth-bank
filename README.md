# Bank

Bank designs banknotes for fictional currencies: one note, front and back, or a whole series from a single design. It is one of the free worldbuilding tools by [Eurth](https://eurth.org), a worldbuilding and roleplay community since 2004, and lives at [bank.eurth.org](https://bank.eurth.org). It opened on 18 December 2026 as door 9 of Eurth's advent calendar.

Fiction only: no real currency codes, no uploads, and every picture says it is a specimen of a fictional currency.

What's planned, what each release added and exactly where work stands is in the [roadmap](roadmap.md).

## Use

1. Give the currency a name, a sign, a code of three letters and an issuing bank, or press Random.
2. Choose the values of the series. Each gets its own ink, paper and border colour, and each note is a step larger than the last.
3. Design one note: layout, border, paper, portrait, vignette, rosette, signatures and serial numbers. The whole series follows.
4. Take it with you: the link holds the whole series; pictures download as SVG, PNG or WebP, each side or the whole series on a sheet; the series exports as Markdown, wikitext, CSV or JSON; the nation's profile file carries the currency to the other Eurth tools.

Nothing is stored in the browser or on a server. A design lives in its link and in the files you save.

## How it's made

- **Astro**, static output, with the designer as a **Svelte 5** island; **TypeScript**; **Vitest**. The look, the shell (header, footer, theme switch, sharing, offline) and the build come from [`@eurth/style`](https://github.com/eurth-org/eurth-style); the nation profile from [`@eurth/profile`](https://github.com/eurth-org/eurth-profile). Its handbook, `node_modules/@eurth/style/HANDBOOK.md`, is the rulebook.
- `src/bank/`: the engine, plain TypeScript with no dependencies. A design goes in, an SVG comes out.
  - `model.ts` (what a design is, and the cleaning of anything that arrives from outside), `fiction.ts` and `data/iso4217.ts` (the fiction-only rules), `words.ts` (values in words), `guilloche.ts` (rosettes and borders), `signature.ts`, `serial.ts`, `art.ts` (our own line art), `render.ts`, `series.ts`, `describe.ts`, `export.ts` (Markdown, wikitext, CSV, JSON), `link.ts`, `profile.ts`, `presets.ts`, `templates.ts`, `invent.ts` (Random), `fun.ts`.
- `src/ui/Designer.svelte`: the designer. `src/pages/`: the four pages and the pictures under `/notes/`. `src/content/`: the guide (Markdown) and the glossary (data). `src/site/`: what only the build needs. `src/assets/mark.svg`: Bank's own mark, a banknote with the Eurth yurt on it.
- `tests/`: the engine, the content, the site, and the checks every Eurth tool runs (`shell.test.js`).

## Development

Node 22.23.4 or newer (CI uses 26).

```sh
npm install
npm run dev       # the site while you work
npm run check     # types: astro check for pages, svelte-check for components
npm run build     # the site, into dist/
npm test          # run after a build: some tests read the built site
npm run axe       # accessibility, every page, both themes
npm run smoke     # the built site in real Chrome: headers, theme, nothing stored, offline
npm run preview   # the built site with its real headers (wrangler dev)
npm run images    # the icons and the sharing image, into public/ (after changing the mark)
npm run iso4217   # refresh the copy of the ISO 4217 code lists
```

Things to know:

- **Fiction only is tested.** `tests/fiction.test.ts` refuses every real code; `tests/render.test.ts` holds the specimen mark and the fine print on every picture; `tests/presets.test.ts` and `tests/invent.test.ts` keep real names, signs and codes out of the templates and out of Random.
- **A link is someone else's input.** Everything from a link or a file goes through `cleanDesign`. When the shape of a design changes, raise `LINK_VERSION` and keep reading the old ones.
- **Every text on a note is pinned to a width** (`text.ts`), because the device's fonts differ and nothing is downloaded.
- **Pictures are drawn by the engine at build time** (`src/site/pictures.ts`): the templates' cards, the guide's figures and the glossary's small pictures. Nothing is drawn by hand. To put a figure in the guide, write `[[figure: name]]` on a line of its own in `src/content/guide.md` and give it a picture in `src/pages/guide.astro`.
- **The handbook moves.** `@eurth/style` updates itself within version 1 every night, and its "Adopted" checks turn a push red when the suite has grown a part Bank hasn't taken up. Read what changed in `node_modules/@eurth/style/HANDBOOK.md` and the starter.
- **The guide's sources** are listed at its foot. Check them when you change it, and move its `updated` date.

## Deployment

Bank runs as a Cloudflare Worker serving static files (`wrangler.jsonc`), on the account that holds the eurth.org zone, at its custom domain. There is no Worker script.

- **Every green push to `main` deploys.** The shared workflow checks, builds and tests the site, opens it in real Chrome (`eurth-axe`, `eurth-smoke`, Lighthouse) and only then deploys.
- **The nightly workflow** rebuilds the site so its menus follow the other tools, and brings new `@eurth/style` and `@eurth/profile` releases within version 1. A live site only takes new packages that pass `eurth-axe` and `eurth-smoke`: if they don't, the site keeps the ones it has, the run ends red and this repository gets an issue saying what failed. To see it here: `npm update @eurth/style @eurth/profile && npm run build && npm run axe && npm run smoke`.
- **Anything of Bank's own that sticks to the top of the screen** stops under the suite's pinned name line: `top: var(--eu-sticky-top, 0px)`, plus its own space, never `top: 0`. The smoke test fails on anything pinned behind it.
- Deploying uses the organisation secret `CLOUDFLARE_API_TOKEN`; without it the step is skipped with a warning. It is the only secret.

Requests and what became of them are in [the feedback log](docs/feedback-log.md).

Made by Orioni for [Eurth](https://eurth.org), a worldbuilding and roleplay community since 2004. Apache 2.0.
