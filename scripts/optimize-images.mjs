/**
 * Converts the PNGs exported from Figma to WebP, in every category folder of
 * src/assets/images (backgrounds/, shapes/, ...),
 * shrinking the ones exported far above the size they are shown at.
 *
 *   node scripts/optimize-images.mjs          convert and delete the PNGs
 *   node scripts/optimize-images.mjs --keep   convert and keep the PNGs
 *
 * Code refers to the images by their .webp name (see src/scripts/assets.ts).
 */
import { readdirSync, statSync, unlinkSync } from 'node:fs'
import { basename, join } from 'node:path'
import sharp from 'sharp'

const DIR = 'src/assets/images'
const KEEP = process.argv.includes('--keep')

/** Longest edge, in px, for images shown much smaller than they were exported. */
const MAX_EDGE = {
  'bg-detective.png': 2560, // full-screen background
  'knob-detective.png': 200, // shown at 50px
  'knob-leviathan.png': 200,
  'logo.png': 200, // shown at 50px
  'cover-leviathan.png': 1000,
}

const QUALITY = 80
const files = readdirSync(DIR, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.png'))
let before = 0
let after = 0

for (const file of files) {
  const src = join(DIR, file)
  const out = src.replace(/\.png$/, '.webp')
  const max = MAX_EDGE[basename(file)]

  let img = sharp(src)
  if (max) img = img.resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
  await img.webp({ quality: QUALITY, alphaQuality: 90, effort: 6, smartSubsample: true }).toFile(out)

  const a = statSync(src).size
  const b = statSync(out).size
  before += a
  after += b
  console.log(`${file.padEnd(32)} ${(a / 1024).toFixed(0).padStart(6)} KB -> ${(b / 1024).toFixed(0).padStart(5)} KB`)
  if (!KEEP) unlinkSync(src)
}

console.log(`\n${files.length} arquivos: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`)
