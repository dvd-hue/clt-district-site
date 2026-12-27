// Every image used by the site, exported from the Figma file and sorted by
// category under src/assets/images (backgrounds, characters, shapes, ...).
// Code names an image by its file name only, so moving it between folders
// changes nothing.
const files = import.meta.glob<string>('../assets/images/**/*', {
  eager: true,
  import: 'default',
  query: '?url',
})

const byName: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  byName[path.slice(path.lastIndexOf('/') + 1)] = url
}

/** URL of a Figma asset by file name, e.g. `asset('logo.webp')`. Throws on a typo. */
export function asset(name: string): string {
  const url = byName[name]
  if (!url) throw new Error(`Unknown asset: ${name}`)
  return url
}
