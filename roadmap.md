# Roadmap

Bank designs banknotes for fictional currencies, one note or a whole series, at bank.eurth.org. It was door 9 of Eurth's 2026 advent calendar and has been live since 18 December 2026.

Three parts: what comes next, what each release added (newest first), and what's not planned.

## Where to pick up

**31 December 2026.** Bank is live at bank.eurth.org since 18 December 2026; the launch workflow opened the door and has been deleted, as the handbook asks. From 19 to 30 December the nightly run ended red every night: the smoke test of the newer `@eurth/style` found the result card pinned behind the suite's name line, so the site was rebuilt each night but held at 1.17.0. That is mended in 0.1.1 (see below), which also brings 1.19.0. `npm run check`, `npm run build`, `npm test` (333 tests), `npm run axe` and `npm run smoke` pass on this machine with 1.19.0. The largest piece of open work is the first one under "Next": the move onto the suite's shared layouts.

**When the nightly run is red,** read its log for the line that starts with `FAIL` (`gh run view <id> --log | grep FAIL`), or the issue it opens in this repository now that `nightly.yml` grants `issues: write`. To see it here: `npm update @eurth/style @eurth/profile && npm run build && npm run axe && npm run smoke`. The live site keeps the packages it had until the checks pass.

To carry on: Node 22.23.4 or newer (Astro needs it; this machine's newer Node is in `/opt/homebrew/bin`), then `npm install`, `npm run check`, `npm run build`, `npm test`.

Decided along the way; say if you'd rather not:

- **The SPECIMEN overprint has a switch, on by default.** The fine print "fictional currency, bank.eurth.org" has no switch and is on every picture.
- **No picture upload at all.** That keeps photos of real banknotes out by construction. The portrait slot takes our own line art, or the arms and flag from a loaded profile.
- **The paper of a note has a texture,** which the suite's flat look (no gradients, glows or shadows) would rule out on a page. The handbook's rule is for the site; a note is the picture the site makes. The texture can be set to plain.
- **A real ISO 4217 code is refused wherever it comes from:** typed, in a link or in a profile file. Names and signs are free to type (plenty of invented nations have a dollar or a crown); only our own templates and Random stay clear of real names, signs and codes.
- **The link is in the suite's own form** (`?d=1.…`, as `encodeState` writes it), with the note in view beside it (`&n=100&s=back`).
- **The profile's `bank` section gets three fields beyond the schema's:** `plural`, `symbol` and `design`. The schema allows extra keys and the real checker passes them.
- **Bank's mark is a banknote with the Eurth yurt on its blue disc where the portrait goes** (`src/assets/mark.svg`): money with Eurth's face on it. The yurt is placed as it is, not redrawn.
- **Save & share and Export sit under the designer, side by side,** not in the result's column, so that the result can stay in view beside the whole form (Stijn's request of 15 November).

## Next

- **Move onto the suite's shared layouts** (the last comment on eurth-org/eurth-bank#1; HANDBOOK.md, "Layouts: a tool writes none of its own", since `@eurth/style` 1.13). The designer becomes `MakerLayout` with `Section`, `Downloads`, `SaveShareCard` and `ExportCard`; the start page `MakerPage`; the written pages `GuidePage`, `GlossaryPage` and `GalleryPage`. Bank's own styles for columns, gaps and what sticks go, `.result` and `.stage` among them, so the next change to an arrangement arrives by itself instead of turning the nightly run red. What doesn't fit (the Front, Back and Whole series tabs, the stack the note slides from, the value chips) stays as small as it can be, and is reported in eurth-org/eurth-style.
- **A picture of one's own in the portrait** (eurth-org/eurth-bank#5, asked by Charkov on Discord). Not decided. Bank takes no uploads today, which is how photos of real banknotes are kept out (see the decisions above and "Not planned"). It needs Stijn's word before anything is built, and a way to keep that promise if the answer is yes.
- **Look at it in Safari and Firefox,** on a phone too. The paper textures are SVG filters and the arms and flag are SVG images inside the SVG; both must survive being drawn to a canvas for PNG and WebP. Chrome does it, and the suite's smoke test runs in Chrome only. If a browser doesn't, fall back to plain paper for that export and say so in a toast. (A browser that can't make WebP is already handled: the file is named for what was made.)
- **Ask Foundations for two things in @eurth/style and @eurth/profile:** an arrow of its own for `eu-select` (the browser's sits against the rounded edge; Bank wraps its dropdowns in `.picker` to draw one inside, and the wrapper can go once the suite has it), and the fields `plural`, `symbol` and `design` in the profile's `bank` section, since Wiki and Card read the symbol.
- **Look at the sharing image in a link preview,** and at Bank in the other tools' menus. The custom domain and the security headers were checked on 31 December 2026.

### After the launch

- Coins, to go with the notes.
- A watermark window and a security thread as drawn features on the note (the guide explains why they are left out for now).
- The value in words in the nation's own language.
- A second serial number, and a choice of where it stands.
- More line art: animals, ships, plants, and a second set of silhouettes in profile.
- The whole series as one sharing picture in the suite's sizes, laid out by Bank, not letterboxed.
- A sound for the note sliding off the stack, behind the footer's sound switch.

## 31 December 2026: 0.1.1, under the name's line

- **The result stops under the suite's pinned name line, not behind it** (eurth-org/eurth-bank#2). The card with the note, and on a phone the note itself, now use `--eu-sticky-top`, the height the header covers just now, so they also make room when the blue bar slides back in on the way up.
- **The nightly run is green again, with @eurth/style 1.19.0.** It had ended red every night from 19 to 30 December: the newer package's smoke test names anything a tool pins behind the name line, so the live site was held at 1.17.0.
- **A red nightly run now opens an issue here** saying what failed and what would have changed: `nightly.yml` grants `issues: write`, as the starter's does.
- **The launch workflow is gone.** It opened the door and has nothing left to do.

## 18 December 2026: 0.1.0, the door opens

- **Bank is live at bank.eurth.org,** door 9 of Eurth's 2026 advent calendar, deployed by the launch workflow.
- **The launch held its own door** (5 December): scheduled every half hour around the door's time, so that GitHub's late scheduler couldn't keep it shut.

## 2 December 2026: 0.1.0, About in Bank's own words

Still not deployed: the site opens on 18 December 2026.

- **About says what Bank does, in its own words:** the window that @eurth/style 1.15 opens from the About pill, the "?" button and the ? key now has two paragraphs written for Bank (`about` in `eurth.config.mjs`), where the search description stood in before.
- **No shortcuts to list:** Bank listens for no keys of its own, so About shows only the suite's two.
- **@eurth/style 1.15.1 and @eurth/profile 1.1.1,** as the nightly update would bring them.

## 28 November 2026: 0.1.0, brought up to @eurth/style 1.11

Still not deployed: the site opens on 18 December 2026.

- **A mark of its own:** a banknote with the Eurth yurt where the portrait goes, in the header of every page, as the favicon and home-screen icon, and on the sharing image.
- **The designer in the suite's sections:** six numbered cards, each under a heading with an icon, and the result in a card of its own that stays in view. The picture's downloads sit with the picture ("Download as": SVG, PNG, WebP, in its own shape or one of the suite's six sizes), named for what the browser really made.
- **Random that asks first:** the suite's Random button, which asks once before it replaces a design; Start again warns the same way.
- **Save & share and Export:** two cards under the designer. The share row has Copy Markdown and the profile's Load and Save; Export gives the series as text in four formats: Markdown (for the forum), wikitext (a wikitable for IIWiki), CSV and JSON. Whatever was typed is written literally in each.
- **Written pages built from the shared parts:** each opens with a page head and a picture; the guide has a table of contents, eight figures drawn by the designer's own engine (each opens in the designer), a note and a way back to the designer; the glossary is cards, nine of them with pictures; the templates are tiles of one shape.
- **The suite's "Nice."** on the one slider that can settle on 69.
- **Checks:** `svelte-check` joins the type check, and `npm run smoke` opens the built site in real Chrome under its real headers.

## 15 November 2026: 0.1.0, built and waiting for its door

The first version. Not deployed: the site opens on 18 December 2026.

- **The designer:** eight numbered steps on the left and the result on the right, which stays in view while the form scrolls. A currency (name, plural, sign, code, issuer), a series of up to twelve values, and one note design that the whole series follows. Drawings and rosettes are chosen from small pictures. Three layouts (portrait left, centred, upright), six borders, four paper textures, a rosette set by six numbers, a portrait slot and a vignette, two signatures, serial numbers and the SPECIMEN overprint. Front, back and the whole series side by side.
- **Fiction only:** every real ISO 4217 code, in use or withdrawn, is refused with a kind sentence and a row of free codes to use instead; no uploads; the fine print on every picture; the specimen mark on by default.
- **Guilloche from numbers:** rosettes and borders are drawn by trigonometry, the same on every device, never traced from anything.
- **Line art of our own:** six silhouettes, six buildings and four landscapes, or the arms and flag from the nation's profile, placed as images.
- **Generated signatures and serial numbers:** the same name always signs the same way; a note keeps its number until a new print run is asked for.
- **Paper textures:** a fine grain, laid, aged or plain, made by an SVG filter. Asked for by Stijn on 14 November.
- **Random:** a whole invented currency at a press, nation, bank, signatories and all, never landing on a real name or code.
- **Twelve templates,** from the selun of Teland to a nation whose money has run away with it, and seven ready-made series of values.
- **Saving:** the whole series in its link; the profile's `bank` section, which leaves every other section as it was.
- **Pictures:** SVG, PNG and WebP of either side of any note or of the whole series, in the note's own shape or the suite's six sizes; Copy link, Copy picture, Copy description and the Share dialog. Every picture has a written description.
- **The guide:** the anatomy of a banknote, feature by feature, how a series is designed and why Bank is fiction only, with two labelled figures drawn by the designer's own engine and twenty sources checked on 15 November 2026. **The glossary:** 49 terms.
- **Delight:** a note slides off a stack as if counted when the value changes; a 69 note gets the suite's "Nice."; a note worth 0 gets "Priceless."
- **The kit:** the starter of @eurth/style 1: an Astro static site with the designer as a Svelte island, the shared shell, strict security headers, offline use, and the launch, CI and nightly workflows. Tests for the engine, the content and the site, and axe on every page in both themes.

## Not planned

- **Real currencies.** No real names, signs or codes in templates, and no real ISO 4217 code anywhere. Bank is for money that doesn't exist.
- **Uploading pictures.** A photo of a real banknote, or of a real person, has no place on a specimen, and a tool that takes no uploads can't be handed one.
- **Print-ready output.** No bleed, crop marks or sheets for a press, and no picture without the fine print. These are pictures for wikis and stories.
- **Imitations of real security features.** The guide explains them; the designer draws none that a machine or a cashier would check, and none of the marks that make copiers refuse a note.
- **Accounts, or designs kept on a server.** A design lives in its link or its profile file; nothing is stored.
- **A Markdown engine with plugins.** The guide is written in a small subset of Markdown and rendered by forty lines of our own (`src/site/markdown.ts`), which is what gives every outbound link its `?ref=` without another dependency.
