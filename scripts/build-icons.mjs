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
 *   src/app/favicon.ico          legacy browsers, 16/32/48
 *
 * Run with `npm run icons` after changing the colours or the letter.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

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

/** `rx` 0 gives the full-bleed square iOS and maskable icons expect. */
function icon({ rx = 116, scale = 1 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512"${rx ? ` rx="${rx}"` : ''} fill="${COFFEE}" />
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">${MARK}</g>
</svg>
`;
}

const rounded = icon({ rx: 116 });
const square = icon({ rx: 0 });
const maskable = icon({ rx: 0, scale: 0.74 });

const render = (source, size) => sharp(Buffer.from(source)).resize(size, size).png().toBuffer();

/**
 * ICO container holding PNG data, which every browser since Vista reads.
 * The directory entry needs explicit byte offsets, hence the manual assembly.
 */
async function buildIco(sizes) {
  const images = await Promise.all(sizes.map((size) => render(rounded, size)));

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = images.map((image, index) => {
    const size = sizes[index];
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

  return Buffer.concat([header, ...entries, ...images]);
}

const outputs = [
  ['public/icon-192.png', await render(rounded, 192)],
  ['public/icon-512.png', await render(rounded, 512)],
  ['public/icon-maskable-512.png', await render(maskable, 512)],
  ['public/apple-icon.png', await render(square, 180)],
  ['src/app/favicon.ico', await buildIco([16, 32, 48])],
];

for (const [file, contents] of outputs) {
  const target = path.join(ROOT, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents);
  process.stdout.write(`${file}  ${contents.length} bytes\n`);
}
