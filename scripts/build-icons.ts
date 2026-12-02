/**
 * Regenerates every icon the site ships from one monogram definition.
 *
 * `public/favicon.svg` is the hand-authored source of the mark; this script
 * redraws the same geometry so the rasters stay in step with it:
 *
 *   public/icon-192.png          browser / manifest
 *   public/icon-512.png          browser / manifest
 *   public/icon-maskable-512.png Android, mark inset into the 80% safe zone
 *   public/apple-icon.png        iOS home screen, full-bleed square
 *   src/app/favicon.ico          legacy browsers, 16/32/48 small variant
 *
 * The 16 and 32 px entries use a separate optical size: a wider, heavier A and
 * no flame dot at 16, because the dot only survives as a stray red speck at
 * that size and the default 37px stroke disappears into the espresso ground.
 * From 48 px up the mark is the same drawing as the SVG.
 *
 * Run with `npm run icons` after changing the colours or the letter. Node
 * executes this file directly — type stripping removes the annotations, so
 * there is no build step, and only erasable TypeScript syntax is allowed.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';

/** `import.meta.dirname` (Node 20.11+) beats hand-rolled URL maths here. */
const ROOT = path.resolve(import.meta.dirname, '..');

const COFFEE = '#16100a';
const CREAM = '#f6efe6';
const FLAME = '#e5566a';

/**
 * Stroke-drawn rather than text, so rasterising never depends on a font being
 * installed. Coordinates are the 512-box form of the 192-box SVG.
 */
const MARK = `
  <g stroke="${CREAM}" stroke-width="37" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M 149 387 L 256 125 L 363 387" />
    <path d="M 192 296 L 320 296" />
  </g>
  <circle cx="405" cy="107" r="24" fill="${FLAME}" />`;

/**
 * Optical size for the .ico's 1x entries. Same 512 box, but the letter is
 * widened and the strokes thickened so the A still resolves one pixel wide at
 * 16 px; the dot is dropped at 16 and enlarged at 32 to stay a circle.
 */
function smallMark(stroke: number, dotRadius: number): string {
  const dot = dotRadius
    ? '<circle cx="404" cy="110" r="' + dotRadius + '" fill="' + FLAME + '" />\n  '
    : '';
  return `
  <g stroke="${CREAM}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M 128 398 L 256 114 L 384 398" />
    <path d="M 182 292 L 330 292" />
  </g>
  ${dot}`;
}

interface IconOptions {
  readonly rx?: number;
  readonly scale?: number;
  readonly mark?: string;
}

/** `rx` 0 gives the full-bleed square iOS and maskable icons expect. */
function icon({ rx = 116, scale = 1, mark = MARK }: IconOptions = {}): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512"${rx ? ` rx="${rx}"` : ''} fill="${COFFEE}" />
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">${mark}</g>
</svg>
`;
}

const rounded = icon({ rx: 116 });
const square = icon({ rx: 0 });
const maskable = icon({ rx: 0, scale: 0.74 });
const small16 = icon({ mark: smallMark(68, 0) });
const small32 = icon({ mark: smallMark(58, 34) });

const render = (source: string, size: number): Promise<Buffer> =>
  sharp(Buffer.from(source)).resize(size, size).png().toBuffer();

type IcoEntry = readonly [size: number, source: string];

/**
 * ICO container holding PNG data, which every browser since Vista reads.
 * The directory entry needs explicit byte offsets, hence the manual assembly.
 */
async function buildIco(entries: readonly IcoEntry[]): Promise<Buffer> {
  const images = await Promise.all(entries.map(([size, source]) => render(source, size)));

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const directory = images.map((image, index) => {
    const size = entries[index][0];
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // 0 means 256
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette size
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(image.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += image.length;
    return entry;
  });

  return Buffer.concat([header, ...directory, ...images]);
}

const outputs: [string, Buffer][] = [
  ['public/icon-192.png', await render(rounded, 192)],
  ['public/icon-512.png', await render(rounded, 512)],
  ['public/icon-maskable-512.png', await render(maskable, 512)],
  ['public/apple-icon.png', await render(square, 180)],
  [
    'src/app/favicon.ico',
    await buildIco([
      [16, small16],
      [32, small32],
      [48, rounded],
    ]),
  ],
];

for (const [file, contents] of outputs) {
  const target = path.join(ROOT, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents);
  process.stdout.write(`${file}  ${contents.length} bytes\n`);
}
