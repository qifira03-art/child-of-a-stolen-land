/**
 * Removes location, camera and all other metadata (EXIF, XMP, IPTC) from
 * photos before they go on the site, and keeps the right way up.
 *
 *   npm run photos -- path/to/photo.jpg [more.jpg …]
 *
 * Each file is written to public/photos/ with the same name.
 * Originals are never changed.
 */
import sharp from 'sharp';
import { basename, join } from 'node:path';
import { mkdir } from 'node:fs/promises';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Give one or more photo paths.');
  process.exit(1);
}
const outDir = 'public/photos';
await mkdir(outDir, { recursive: true });

for (const file of files) {
  const out = join(outDir, basename(file).replace(/\.(jpe?g|png|heic|webp)$/i, '.jpg'));
  // .rotate() applies the EXIF orientation, then sharp drops all metadata
  // because withMetadata() is not called.
  await sharp(file)
    .rotate()
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  const meta = await sharp(out).metadata();
  if (meta.exif || meta.xmp || meta.iptc) throw new Error(`Metadata left in ${out}`);
  console.log(`✓ ${out} (no metadata)`);
}
