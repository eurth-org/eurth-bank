/**
 * The pictures the pages show, made at build time by the same engine as the designer: a note for
 * each template, the figures of the guide and the small pictures of the glossary. They are written
 * out as files under /notes/, so a page of twelve templates stays light. Each has a description
 * for its alt text and, where it makes sense, the link that opens it in the designer.
 * Build time only.
 */
import tokens from '@eurth/style/tokens.json';
import { resolveColors } from '@eurth/style';
import { describeSeries } from '../bank/describe';
import { rosettePaths } from '../bank/guilloche';
import { designQuery } from '../bank/link';
import { cleanDesign, defaultDesign, type Design, type Rosette, type Side, type Texture } from '../bank/model';
import { rosettePresets } from '../bank/presets';
import { noteParts, renderNote } from '../bank/render';
import { renderSeries, sheetParts } from '../bank/series';
import { signaturePath } from '../bank/signature';
import { templates } from '../bank/templates';
import { anatomySvg } from './anatomy';

const night = resolveColors(tokens as Parameters<typeof resolveColors>[0], 'dark');
const markers = { fill: night.night ?? '#002b36', text: night.parchment ?? '#fcf6e1' };

/** The note of a series that shows it best on a card: the third value, or the last of a short one. */
export const showIndex = (design: Design): number => Math.min(2, design.series.denominations.length - 1);

export interface Picture {
  name: string;
  svg: string;
  width: number;
  height: number;
  alt: string;
  /** Where the picture opens in the designer, when it is a design. */
  href?: string;
}

const start = JSON.stringify(defaultDesign());
/** The link that opens a design in the designer. The design Bank opens with needs no link at all. */
export function openLink(design: Design, value?: number, side: Side = 'front'): string {
  const view = value === undefined ? undefined : { value, side };
  if (JSON.stringify(design) === start && (!view || (view.value === 100 && view.side === 'front'))) return '/';
  return `/?${designQuery(design, view)}`;
}

function note(name: string, design: Design, index: number, side: Side): Picture {
  const parts = noteParts(design, index, side);
  const value = design.series.denominations[index]?.value ?? 0;
  return { name, svg: renderNote(design, index, side, { idPrefix: `picture-${name}` }), width: parts.width / 2, height: parts.height / 2, alt: parts.description, href: openLink(design, value, side) };
}

/**
 * A note on a card of one fixed shape (16 by 10), so that long notes and upright ones line up in
 * a gallery. The card itself is see-through; the tile's own ground shows round the note.
 */
function card(name: string, design: Design, index: number): Picture {
  const parts = noteParts(design, index, 'front', { idPrefix: `picture-${name}` });
  const [width, height] = [1760, 1100];
  const scale = Math.min((width - 120) / parts.width, (height - 120) / parts.height);
  const x = Math.round((width - parts.width * scale) / 2);
  const y = Math.round((height - parts.height * scale) / 2);
  return {
    name,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width / 4}" height="${height / 4}"><g transform="translate(${x} ${y}) scale(${Math.round(scale * 10000) / 10000})">${parts.body}</g></svg>`,
    width: width / 4,
    height: height / 4,
    alt: parts.description,
    href: openLink(design),
  };
}

/** A rosette by itself on the parchment of the 100 selun note, in its ink. */
function rosette(name: string, preset: Rosette, words: string): Picture {
  const paths = rosettePaths(preset, 500, 500, 440)
    .map((d) => `<path d="${d}"/>`)
    .join('');
  const design = cleanDesign({ ...defaultDesign(), note: { ...defaultDesign().note, rosette: preset } });
  return {
    name,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="400" height="400"><rect width="1000" height="1000" rx="40" fill="#f3e6c4"/><g fill="none" stroke="#1b6fa0" stroke-width="5">${paths}</g></svg>`,
    width: 400,
    height: 400,
    alt: words,
    href: openLink(design, 100),
  };
}

function signature(): Picture {
  return {
    name: 'signature',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 260" width="330" height="130"><rect width="660" height="260" rx="20" fill="#f3e6c4"/><path d="${signaturePath('Mara Venn', 300, 100)}" transform="translate(30 30) scale(2)" fill="none" stroke="#222222" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    width: 330,
    height: 130,
    alt: 'A signature as Bank makes one: a looping scribble with a line swept back under it, generated from the name Mara Venn.',
  };
}

const withTexture = (texture: Texture): Design => cleanDesign({ ...defaultDesign(), note: { ...defaultDesign().note, texture } });
const preset = (id: string): Rosette => (rosettePresets.find((p) => p.id === id) ?? rosettePresets[0]!).rosette;

export function pictures(): Picture[] {
  const selun = defaultDesign();
  const hundred = selun.series.denominations.findIndex((d) => d.value === 100);
  const cards = templates.map((t) => card(t.id, t.design, showIndex(t.design)));
  const figures: Picture[] = (['front', 'back'] as const).map((side) => ({ name: `anatomy-${side}`, ...anatomySvg(side, markers), href: openLink(selun, 100, side) }));
  const sheet = sheetParts(selun, { sides: 'front' });
  const series: Picture = {
    name: 'series',
    svg: renderSeries(selun, { sides: 'front' }),
    width: sheet.width / 2,
    height: sheet.height / 2,
    alt: `The fronts of all six notes of the selun, side by side, each in its own colours and each a little larger than the last. ${describeSeries(selun)}`,
    href: '/',
  };
  return [
    ...cards,
    ...figures,
    note('front', selun, hundred, 'front'),
    note('back', selun, hundred, 'back'),
    series,
    rosette('rosette-rings', preset('rings'), 'A rosette with its waves at rest: ten plain rings, one inside the other, in blue on parchment.'),
    rosette('rosette-classic', preset('classic'), 'A guilloche rosette of eight rings and twelve petals, each ring turned against the next so the lines cross like lace, in blue on parchment.'),
    rosette('rosette-shell', preset('shell'), 'A guilloche rosette of twelve rings and five deep petals that spiral like a shell, in blue on parchment.'),
    note('paper-grain', withTexture('grain'), hundred, 'front'),
    note('paper-laid', withTexture('laid'), hundred, 'front'),
    note('paper-aged', withTexture('aged'), hundred, 'front'),
    note('vignette', templates.find((t) => t.id === 'zevar')!.design, 2, 'back'),
    note('border', templates.find((t) => t.id === 'tessel')!.design, 2, 'front'),
    signature(),
  ];
}

let made: Picture[] | undefined;
export function picture(name: string): Picture {
  made ??= pictures();
  const found = made.find((p) => p.name === name);
  if (!found) throw new Error(`No picture called ${name}`);
  return found;
}
