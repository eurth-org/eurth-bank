import { describe, expect, it } from 'vitest';
import { toCsv, toJson, toMarkdown, toWikitext } from '../src/bank/export';
import { designLink } from '../src/bank/link';
import { cleanDesign, defaultDesign } from '../src/bank/model';
import { designFromSection } from '../src/bank/profile';
import { templates } from '../src/bank/templates';

const link = designLink(defaultDesign());
/** A design whose every text is trying to become markup. */
const hostile = cleanDesign({
  currency: { name: '**bold** [x](y) | pipe', plural: "''wiki'' {{t}} [[l]]", symbol: '=1+1', code: 'QQQ', issuer: '# Heading | of `code`' },
  note: { signatories: [{ name: '=SUM(A1)', title: '"quoted", comma' }] },
});

describe('Markdown', () => {
  it('writes the series as a heading, a sentence, a table, a list and the link back', () => {
    expect(toMarkdown(defaultDesign(), link)).toBe(
      [
        '## The selun of the Bank of Teland',
        '',
        'The selun (code TLS, sign Ŝ) is a fictional currency, issued by the Bank of Teland. It has 6 notes.',
        '',
        '| Value | In words | Ink | Paper | Size |',
        '| --- | --- | --- | --- | --- |',
        '| 5 | five selun | dark green | pale green | 130 by 68 mm |',
        '| 10 | ten selun | dark red | pale pink | 136 by 70 mm |',
        '| 20 | twenty selun | purple | pale pink | 142 by 72 mm |',
        '| 50 | fifty selun | dark blue | pale blue | 148 by 74 mm |',
        '| 100 | one hundred selun | blue | parchment | 154 by 76 mm |',
        '| 200 | two hundred selun | dark grey | pale grey | 160 by 78 mm |',
        '',
        '- **Layout:** Portrait left',
        '- **Border:** Stitched line',
        '- **Paper:** Fine grain',
        '- **On the front:** a plain silhouette, head and shoulders',
        '- **On the back:** a lighthouse on a rock, its lamp lit',
        '- **Signed by:** Mara Venn \\(Governor\\) and Ilse Tarrow \\(Chief Cashier\\)',
        '',
        `Designed with Bank: ${link}`,
        '',
      ].join('\n'),
    );
  });

  it('says it is fictional, and ends with the link, for every template', () => {
    for (const t of templates) {
      const text = toMarkdown(t.design, designLink(t.design));
      expect(text).toContain('is a fictional currency');
      expect(text.trimEnd().endsWith(designLink(t.design))).toBe(true);
      expect(text.split('\n').filter((line) => line.startsWith('| ')).length).toBe(t.design.series.denominations.length + 2);
    }
  });

  it('writes what a visitor typed literally, so it cannot turn into markup', () => {
    const text = toMarkdown(hostile, link);
    expect(text).toContain('\\*\\*bold\\*\\* \\[x\\]\\(y\\) \\| pipe');
    expect(text).toContain('\\# Heading \\| of \\`code\\`');
    expect(text).not.toMatch(/^\| .*[^\\]\| pipe/m);
    // Every row of the table still has its five cells.
    for (const line of text.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| ---'))) {
      expect(line.split(/(?<!\\)\|/).length).toBe(7);
    }
  });
});

describe('wikitext', () => {
  it('writes a sentence, a wikitable and a list', () => {
    const text = toWikitext(defaultDesign(), link);
    expect(text).toContain("The '''selun''' (code: TLS; sign: Ŝ) is the currency issued by the Bank of Teland.");
    expect(text).toContain('{| class="wikitable"\n|+ Banknotes of the selun\n! Value !! In words !! Ink !! Paper !! Size\n|-\n| 5 || five selun || dark green || pale green || 130 × 68 mm');
    expect(text).toContain('|}');
    expect(text).toContain("* '''Layout:''' Portrait left");
    expect(text.split('|-').length - 1).toBe(6);
  });

  it('wraps anything that could be markup in nowiki', () => {
    const text = toWikitext(hostile, link);
    expect(text).toContain("<nowiki>five ''wiki'' {{t}} [[l]]</nowiki>");
    expect(text).toContain('<nowiki>**bold** [x](y) | pipe</nowiki>');
    expect(text).not.toMatch(/\| [^|\n]*\{\{t\}\}(?![^<]*<\/nowiki>)/);
    const nested = toWikitext(cleanDesign({ currency: { name: 'a</nowiki>{{x}}', code: 'QQQ' } }), link);
    expect(nested.split('</nowiki>').length).toBe(nested.split('<nowiki>').length);
  });

  it('keeps the link where it cannot break the page', () => {
    expect(toWikitext(defaultDesign(), 'https://bank.eurth.org/?d=1.a--b')).toContain('<!-- Designed with Bank: https://bank.eurth.org/?d=1.a%2D%2Db -->');
  });
});

describe('CSV', () => {
  it('has a row for every note, with colours as codes and sizes as numbers', () => {
    const lines = toCsv(defaultDesign()).trimEnd().split('\n');
    expect(lines[0]).toBe('value,unit,in_words,ink,paper,border,width_mm,height_mm');
    expect(lines[5]).toBe('100,selun,one hundred selun,#1b6fa0,#f3e6c4,#ab7527,154,76');
    expect(lines.length).toBe(7);
  });

  it('quotes what needs quoting and never starts a cell like a formula', () => {
    const text = toCsv(cleanDesign({ currency: { name: 'a, "b"', plural: '=SUM(A1)', code: 'QQQ' }, series: { denominations: [{ value: 5 }] } }));
    expect(text.split('\n')[1]).toBe(`5,'=SUM(A1),"five '=SUM(A1)",#276d43,#e3ecd5,#7a5c1e,130,68`.replace(`"five '=SUM(A1)"`, 'five =SUM(A1)'));
  });
});

describe('JSON', () => {
  it("is the profile's bank section, and brings the design back", () => {
    for (const design of [defaultDesign(), ...templates.map((t) => t.design)]) {
      const data = JSON.parse(toJson(design));
      expect(data.link).toBe(designLink(design));
      expect(designFromSection(data)).toEqual(design);
    }
  });
});
