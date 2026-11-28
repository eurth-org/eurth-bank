/**
 * The series as text, to paste elsewhere or to keep as a file: Markdown for the Eurth forum and
 * most wikis, wikitext for IIWiki, CSV for a spreadsheet and JSON for other tools. Each says the
 * same thing: the currency, every note of the series, and how the notes are designed.
 *
 * Whatever a visitor typed is written literally in every format, so a name can never turn into
 * markup where it is pasted.
 */
import { markdownTable, markdownText } from '@eurth/style';
import { colourName } from './colors';
import { BORDER_NAMES, LAYOUT_NAMES, TEXTURE_NAMES, signedBy, slotWords } from './describe';
import { cleanDesign, noteSize, type Design } from './model';
import { bankSection } from './profile';
import { formatNumeral, unitFor, valueInWords } from './words';

interface Row {
  value: string;
  words: string;
  ink: string;
  paper: string;
  size: string;
  hex: [string, string, string];
  mm: [number, number];
}

function rows(design: Design): Row[] {
  return design.series.denominations.map((d, i) => {
    const size = noteSize(design, i);
    return {
      value: formatNumeral(d.value),
      words: design.currency.name ? valueInWords(d.value, design.currency) : '',
      ink: colourName(d.ink),
      paper: colourName(d.paper),
      size: `${size.width} by ${size.height} mm`,
      hex: [d.ink, d.paper, d.accent],
      mm: [size.width, size.height],
    };
  });
}

/** The facts of the design, as pairs: what it is called and what was chosen. */
function facts(design: Design): [string, string][] {
  const { note } = design;
  const list: [string, string][] = [
    ['Layout', LAYOUT_NAMES[note.layout]],
    ['Border', BORDER_NAMES[note.border]],
    ['Paper', TEXTURE_NAMES[note.texture]],
  ];
  const front = slotWords(note.front);
  const back = slotWords(note.back);
  if (front) list.push(['On the front', front]);
  if (back) list.push(['On the back', back]);
  const signed = signedBy(design);
  if (signed) list.push(['Signed by', signed]);
  return list;
}

const the = (issuer: string): string => (/^the /i.test(issuer) ? issuer : `the ${issuer}`);

/** The series as Markdown: a heading, a sentence, the notes as a table, the design as a list, and the link back. */
export function toMarkdown(input: Design, link: string): string {
  const design = cleanDesign(input);
  const { currency } = design;
  const name = currency.name || 'A currency';
  const tags = [currency.code && `code ${currency.code}`, currency.symbol && `sign ${currency.symbol}`].filter(Boolean).join(', ');
  const count = design.series.denominations.length;
  return [
    `## The ${markdownText(name)}${currency.issuer ? ` of ${markdownText(the(currency.issuer))}` : ''}`,
    '',
    `The ${markdownText(name)}${tags ? ` (${markdownText(tags)})` : ''} is a fictional currency${currency.issuer ? `, issued by ${markdownText(the(currency.issuer))}` : ''}. It has ${count === 1 ? 'one note' : `${count} notes`}.`,
    '',
    markdownTable(
      ['Value', 'In words', 'Ink', 'Paper', 'Size'],
      rows(design).map((r) => [r.value, r.words, r.ink, r.paper, r.size]),
    ),
    '',
    ...facts(design).map(([label, value]) => `- **${label}:** ${markdownText(value)}`),
    '',
    `Designed with Bank: ${link}`,
    '',
  ].join('\n');
}

/** Text as a wiki reads it literally: anything that could be markup is wrapped in nowiki. */
function wikiText(text: string): string {
  const plain = text.replace(/<\/?nowiki[^>]*>/gi, '');
  return /[[\]{}|<>'=*#:;~!_]/.test(plain) ? `<nowiki>${plain.replace(/</g, '&lt;')}</nowiki>` : plain;
}

/** The series as wikitext for IIWiki: a sentence, the notes as a wikitable, the design as a list. */
export function toWikitext(input: Design, link: string): string {
  const design = cleanDesign(input);
  const { currency } = design;
  const name = currency.name || 'currency';
  const tags = [currency.code && `code: ${wikiText(currency.code)}`, currency.symbol && `sign: ${wikiText(currency.symbol)}`].filter(Boolean).join('; ');
  const table = rows(design)
    .map((r) => `|-\n| ${r.value} || ${wikiText(r.words)} || ${r.ink} || ${r.paper} || ${r.mm[0]} × ${r.mm[1]} mm`)
    .join('\n');
  return [
    `The '''${wikiText(name)}'''${tags ? ` (${tags})` : ''} is the currency${currency.issuer ? ` issued by ${wikiText(the(currency.issuer))}` : ''}.`,
    '',
    '{| class="wikitable"',
    `|+ Banknotes of the ${wikiText(name)}`,
    '! Value !! In words !! Ink !! Paper !! Size',
    table,
    '|}',
    '',
    ...facts(design).map(([label, value]) => `* '''${label}:''' ${wikiText(value)}`),
    '',
    `<!-- Designed with Bank: ${link.replace(/--/g, '%2D%2D')} -->`,
    '',
  ].join('\n');
}

const csvCell = (value: string | number): string => {
  const text = String(value);
  // A cell that begins like a formula is written as text, so a spreadsheet never runs it.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

/** The notes as CSV, one a line, with the colours as hex codes and the sizes as numbers. */
export function toCsv(input: Design): string {
  const design = cleanDesign(input);
  const unit = unitFor(2, design.currency);
  const head = ['value', 'unit', 'in_words', 'ink', 'paper', 'border', 'width_mm', 'height_mm'];
  const lines = rows(design).map((r, i) =>
    [design.series.denominations[i]?.value ?? 0, unit, r.words, r.hex[0], r.hex[1], r.hex[2], r.mm[0], r.mm[1]].map(csvCell).join(','),
  );
  return `${[head.join(','), ...lines].join('\n')}\n`;
}

/** The currency as data: the profile's "bank" section, with its link. */
export function toJson(input: Design): string {
  return `${JSON.stringify(bankSection(cleanDesign(input)), null, 2)}\n`;
}
