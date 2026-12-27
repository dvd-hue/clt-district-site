import { asset } from '../assets'
import { SECTIONS, type SectionId } from '../content'
import { cls, h, setStyle } from '../dom'
import { getCurrentSection, getPageSections, onSectionChange } from '../navigation'
import { getTheme, onThemeChange, type Theme } from '../theme'

type Background = {
  color?: string
  image?: string
  imageOpacity?: number
  /** Colour laid over the image, e.g. a translucent black. */
  overlay?: string
}

/** Background of each section, per theme, as in the Figma frames. */
const BACKGROUNDS: Record<SectionId, Record<Theme, Background>> = {
  inicio: {
    light: { color: '#e9e9e9', image: asset('bg-paper-light.webp'), imageOpacity: 0.5 },
    dark: { color: '#2c2d32', image: asset('bg-dark.webp'), imageOpacity: 0.15 },
  },
  'limbus-company': {
    light: { image: asset('bg-limbus.webp'), overlay: '#00000070' },
    dark: { image: asset('bg-limbus.webp'), overlay: '#00000099' },
  },
  leviata: {
    light: { image: asset('bg-leviathan.webp'), overlay: '#0000007d' },
    dark: { image: asset('bg-leviathan.webp'), overlay: '#000000a6' },
  },
  'detetive-da-distorcao': {
    light: { image: asset('bg-detective.webp'), overlay: '#0000007d' },
    dark: { image: asset('bg-detective.webp'), overlay: '#000000a6' },
  },
  faq: {
    light: { color: '#e9e9e9', image: asset('bg-paper-light.webp'), imageOpacity: 0.5 },
    dark: { color: '#2c2d32', image: asset('bg-dark-2.webp'), imageOpacity: 0.15 },
  },
  equipe: {
    light: { color: '#e9e9e9', image: asset('bg-equipe-light.webp'), imageOpacity: 0.5 },
    dark: { color: '#2c2d32', image: asset('bg-equipe-dark.webp'), imageOpacity: 0.15 },
  },
}

const COVER = 'absolute inset-0 size-full object-cover'

/**
 * Fixed layer behind the page. The home background is the base and is always
 * shown; every other section's background fades in over it while that section
 * is the current one, so moving between sections cross-fades the backgrounds.
 * A work's own page has just the base and its own background.
 */
export function createBackgrounds() {
  const sections = getPageSections()
  const layers = SECTIONS.filter(({ id }, i) => i === 0 || sections.includes(id)).map(({ id }, i) => {
    const image = h('img', { alt: '', class: COVER })
    const overlay = h('div', { class: COVER })
    const el = h('div', { class: cls('bg-layer absolute inset-0', i === 0 && 'bg-layer-base bg-layer-shown') }, image, overlay)
    return { id, base: i === 0, el, image, overlay }
  })

  /** Paints each layer for the theme. */
  const paint = () => {
    for (const layer of layers) {
      const bg = BACKGROUNDS[layer.id][getTheme()]
      setStyle(layer.el, { backgroundColor: bg.color })
      layer.image.hidden = !bg.image
      if (bg.image) layer.image.src = bg.image
      setStyle(layer.image, { opacity: bg.imageOpacity ?? 1 })
      layer.overlay.hidden = !bg.overlay
      setStyle(layer.overlay, { backgroundColor: bg.overlay })
    }
  }

  /** Shows the base and the current section's layer. */
  const show = () => {
    for (const layer of layers) layer.el.classList.toggle('bg-layer-shown', layer.base || layer.id === getCurrentSection())
  }

  paint()
  show()
  onThemeChange(paint)
  onSectionChange(show)

  return h('div', { class: 'pointer-events-none fixed inset-0 -z-10', 'aria-hidden': 'true' }, layers.map((l) => l.el))
}
