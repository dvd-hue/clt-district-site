/**
 * Screen layout. Each section draws its Figma frame at design size and scales
 * it to the window; the scale lives in the CSS variable `--s` on <html>, so a
 * resize only updates that variable. Crossing the mobile breakpoint switches
 * the compositions (1920×1080 ↔ 360×800), which rebuilds the sections.
 */

/** Height of the fixed navbar, in CSS pixels, on every breakpoint. */
export const NAV_HEIGHT = 80
/** Below this width the mobile (360px) compositions are used (Tailwind's `md`). */
export const MOBILE_BREAKPOINT = 768
/** Below this width the navbar collapses into the hamburger menu (Tailwind's `nav`, see main.css). */
export const COMPACT_NAV_BREAKPOINT = 1100

/** The Figma frames: 1920×1080 on desktop, 360×800 on mobile. */
export const FRAMES = {
  desktop: { width: 1920, height: 1080 },
  mobile: { width: 360, height: 800 },
} as const

export type Layout = {
  mobile: boolean
  compactNav: boolean
  /** Factor that maps a design pixel to a CSS pixel. */
  scale: number
}

function measure(): Layout {
  const w = window.innerWidth
  const h = window.innerHeight
  const mobile = w < MOBILE_BREAKPOINT
  const frame = mobile ? FRAMES.mobile : FRAMES.desktop
  // Fit the frame (minus the navbar strip, which is a real element) inside the viewport.
  const scale = Math.min(w / frame.width, Math.max(h - NAV_HEIGHT, 200) / (frame.height - NAV_HEIGHT))
  return { mobile, compactNav: w < COMPACT_NAV_BREAKPOINT, scale }
}

let layout = measure()
const listeners = new Set<(layout: Layout, previous: Layout) => void>()

export const getLayout = () => layout

/** Runs `listener` when the mobile or compact-navbar mode changes. */
export function onLayoutChange(listener: (layout: Layout, previous: Layout) => void) {
  listeners.add(listener)
}

function applyScale() {
  document.documentElement.style.setProperty('--s', String(layout.scale))
}

window.addEventListener('resize', () => {
  const previous = layout
  layout = measure()
  applyScale()
  if (layout.mobile !== previous.mobile || layout.compactNav !== previous.compactNav) {
    for (const listener of listeners) listener(layout, previous)
  }
})

applyScale()
