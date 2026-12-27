/**
 * Light/dark theme. The theme is the `dark` class on <html>, which Tailwind's
 * `dark:` variant reads (see styles/main.css). It is saved in the browser and
 * defaults to the system setting.
 *
 * Images that differ per theme carry both URLs (`themed()`); switching the
 * theme swaps their src instead of rebuilding the page.
 */

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'clt-theme'

function initialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

let theme: Theme = initialTheme()
const listeners = new Set<(theme: Theme) => void>()

export const getTheme = () => theme
export const isDark = () => theme === 'dark'

export function onThemeChange(listener: (theme: Theme) => void) {
  listeners.add(listener)
}

export function toggleTheme() {
  theme = theme === 'light' ? 'dark' : 'light'
  localStorage.setItem(STORAGE_KEY, theme)
  applyTheme()
  for (const listener of listeners) listener(theme)
}

/** An image source: one URL, or one per theme. */
export type Src = string | { light: string; dark: string }

export const themed = (light: string, dark: string): Src => ({ light, dark })

const pick = (src: Src) => (typeof src === 'string' ? src : src[theme])

/** Attributes for an <img> showing `src`; a themed source follows the theme. */
export function srcAttrs(src: Src) {
  if (typeof src === 'string') return { src }
  return { src: pick(src), 'data-src-light': src.light, 'data-src-dark': src.dark }
}

/** Points an existing <img> at `src` (used when a component changes its image). */
export function setSrc(img: HTMLImageElement, src: Src) {
  for (const [name, value] of Object.entries(srcAttrs(src))) img.setAttribute(name, value)
  if (typeof src === 'string') {
    img.removeAttribute('data-src-light')
    img.removeAttribute('data-src-dark')
  }
}

function applyTheme() {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-src-dark]')) {
    img.src = img.dataset[theme === 'dark' ? 'srcDark' : 'srcLight']!
  }
}

applyTheme()
