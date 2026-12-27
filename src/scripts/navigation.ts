import { SECTIONS, WORK_PAGES, type SectionId } from './content'

/**
 * The page does not scroll: one section fills the screen at a time and the
 * others wait, invisible, in the same place. A wheel notch, a swipe, a key or
 * a link to "#section" swaps the whole section (see .section in styles/main.css).
 */

/** How long a swap takes (the .section-current transition in styles/main.css);
 *  input that arrives meanwhile is ignored. */
const SWAP_MS = 900
/** A trackpad keeps sending wheel events after the swipe (inertia): treat a
 *  stream of events with gaps shorter than this as one gesture. */
const GESTURE_GAP_MS = 180
/** Minimum vertical travel for a swipe on touch screens. */
const SWIPE_PX = 50

/** Every section, in order: the home page (index.html) shows them all. */
export const ALL_SECTIONS: readonly SectionId[] = SECTIONS.map((s) => s.id)

let ids: readonly SectionId[] = ALL_SECTIONS
let current: SectionId = ALL_SECTIONS[0]
let lockedUntil = 0
const listeners = new Set<(current: SectionId, previous: SectionId) => void>()

/** The section on screen. */
export const getCurrentSection = () => current

/** The sections on this page, in order. */
export const getPageSections = () => ids

export function onSectionChange(listener: (current: SectionId, previous: SectionId) => void) {
  listeners.add(listener)
}

/**
 * Where a link to a section should go from this page: "#id" when the section
 * is here; otherwise the work's own page (limbuscompany.html, ...) or, for
 * the other sections, that section of the home page ("./#faq").
 */
export function sectionHref(id: SectionId) {
  if (ids.includes(id)) return `#${id}`
  const page = WORK_PAGES[id]
  return page ? `./${page}` : `./#${id}`
}

const isOnPage = (value: string): value is SectionId => (ids as readonly string[]).includes(value)

/** The section named by the URL's "#hash", if it is on this page; else the first one. */
function fromHash(): SectionId {
  const hash = decodeURIComponent(window.location.hash.slice(1))
  return isOnPage(hash) ? hash : ids[0]
}

export function goTo(id: SectionId) {
  if (id === current) return
  const previous = current
  current = id
  lockedUntil = performance.now() + SWAP_MS
  history.replaceState(null, '', `#${id}`)
  for (const listener of listeners) listener(current, previous)
}

/** Whether `target` sits in an element that can still scroll by `dy` itself
 *  (the chapter lists, a sheet): then the gesture belongs to it. */
function insideScrollable(target: EventTarget | null, dy: number) {
  for (let el = target instanceof Element ? target : null; el && el !== document.body; el = el.parentElement) {
    const { overflowY } = getComputedStyle(el)
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
      if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true
      if (dy < 0 && el.scrollTop > 0) return true
    }
  }
  return false
}

/** Input that belongs to an open dialog (mobile menu, chapter or update sheet). */
const inDialog = (target: EventTarget | null) => target instanceof Element && !!target.closest('dialog[open]')

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

function step(direction: number) {
  const i = ids.indexOf(current) + Math.sign(direction)
  if (i >= 0 && i < ids.length) goTo(ids[i])
}

/** Runs `step` unless a swap is in progress; input during a swap (or the
 *  tail of the gesture that started it) keeps the lock alive. */
function gesture(direction: number) {
  const now = performance.now()
  if (now < lockedUntil) {
    lockedUntil = Math.max(lockedUntil, now + GESTURE_GAP_MS)
    return
  }
  lockedUntil = now + GESTURE_GAP_MS
  step(direction)
}

/** Starts section navigation for a page showing `sections`. */
export function startNavigation(sections: readonly SectionId[]) {
  ids = sections
  current = fromHash()

  window.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX) || Math.abs(e.deltaY) < 2) return
      if (inDialog(e.target) || insideScrollable(e.target, e.deltaY)) return
      gesture(e.deltaY)
    },
    { passive: true },
  )

  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
    if (inDialog(e.target) || isEditable(e.target)) return
    let direction = 0
    if (e.key === 'ArrowDown' || e.key === 'PageDown') direction = 1
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') direction = -1
    else if (e.key === ' ' && !(e.target instanceof Element && e.target.closest('button, a, summary'))) {
      direction = e.shiftKey ? -1 : 1
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      goTo(e.key === 'Home' ? ids[0] : ids[ids.length - 1])
      return
    }
    if (!direction || insideScrollable(e.target, direction)) return
    e.preventDefault()
    gesture(direction)
  })

  let touch: { x: number; y: number; target: EventTarget | null } | null = null
  window.addEventListener(
    'touchstart',
    (e) => {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, target: e.target } : null
    },
    { passive: true },
  )
  window.addEventListener(
    'touchend',
    (e) => {
      if (!touch) return
      const dy = touch.y - e.changedTouches[0].clientY
      const dx = touch.x - e.changedTouches[0].clientX
      const { target } = touch
      touch = null
      if (Math.abs(dy) < SWIPE_PX || Math.abs(dy) < Math.abs(dx)) return
      if (inDialog(target) || insideScrollable(target, dy)) return
      gesture(dy)
    },
    { passive: true },
  )

  // Links to a section of this page ("#faq") swap to it instead of jumping.
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
    const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
    const id = link?.hash.slice(1) ?? ''
    if (!isOnPage(id)) return
    e.preventDefault()
    goTo(id)
  })

  window.addEventListener('hashchange', () => goTo(fromHash()))
}
