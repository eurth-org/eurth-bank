// What this tool is called and where it lives. Read at build time only: astro.config.mjs, the
// frontmatter of .astro pages, tests and tools/. Never import this from a Svelte component or a
// <script>: it pulls in the list of every Eurth tool, and browser code must not carry that
// (HANDBOOK.md, Launch). Hand the component what it needs as props instead.
import { defineSite } from '@eurth/style/build';

export const site = defineSite({
  // The subdomain, and the tool's id in @eurth/style's tools.json.
  id: 'bank',
  name: 'Bank',
  url: 'https://bank.eurth.org',
  // "<Name>: free online <thing> maker for worldbuilders"
  title: 'Bank: free online banknote maker for worldbuilders',
  description: 'A free online banknote maker for worldbuilders: design the money of your invented nation, one note or a whole series, and take it with you as a link, a picture or a profile file. No account needed.',
  tagline: "Money with your nation's face on it",
  // What About says Bank does, in Bank's own words (HANDBOOK.md, Shell). Bank has no keyboard
  // shortcuts of its own, so there is no "keys".
  about: [
    'Name a currency, pick its values and design one note. Bank draws the rest: front and back of every value, each in its own colours and a step larger than the last, with a portrait, a rosette, signatures and serial numbers. Take the notes as pictures and the series as a table for your wiki.',
    `Start from one of the twelve templates, or press Random and edit what comes out. Bank is for money that doesn't exist and is strict about it: it refuses every real currency code, takes no photographs, and writes "fictional currency" in the margin of every picture.`,
  ],
  pages: [
    { href: '/', label: 'Designer' },
    { href: '/templates/', label: 'Templates' },
    { href: '/guide/', label: 'Guide' },
    { href: '/glossary/', label: 'Glossary' },
  ],
  repo: 'https://github.com/eurth-org/eurth-bank',
  ogAlt: 'Bank, the banknote designer for fictional currencies, at bank.eurth.org: the Eurth yurt beside a specimen 100 selun note of the Bank of Teland.',
});
