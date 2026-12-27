import type { SectionId } from '../content'
import { cls, h, replaceChildren, type Child, type Style } from '../dom'
import { FRAMES, NAV_HEIGHT, getLayout, onLayoutChange } from '../layout'

type PerLayout = { desktop?: () => Child; mobile?: () => Child }

export type SectionDef = {
  id: SectionId
  label: string
  desktop: () => Child
  mobile: () => Child
  /**
   * Decorations that bleed off the screen edges (stripes, ribbons, tapes).
   * Wrap each group in corner() so it sticks to that corner of the screen
   * instead of to the centred composition.
   */
  edges?: PerLayout
  /** Extra classes of the <section> (e.g. colour variables). */
  class?: string
  /** Content placed after the stage, outside the scaled composition. */
  after?: () => Child
}

/**
 * One full-screen section. All sections fill the same screen; only the
 * current one is shown and interactive (page.ts toggles that, navigation.ts
 * decides it). Backgrounds live in the fixed backgrounds layer; the Figma
 * composition sits on a scaled stage, and the edge decorations on a layer
 * that spans the whole screen. Crossing the mobile breakpoint rebuilds it.
 */
export function createSection(def: SectionDef) {
  const el = h('section', {
    id: def.id,
    'aria-label': def.label,
    class: cls('section fixed inset-0 isolate flex flex-col items-center overflow-clip pt-20', def.class),
  })

  const render = () => {
    const { mobile } = getLayout()
    const edges = mobile ? def.edges?.mobile : def.edges?.desktop
    replaceChildren(
      el,
      edges && h('div', { class: 'pointer-events-none absolute inset-0 overflow-hidden', 'aria-hidden': 'true' }, edges()),
      stage(mobile, mobile ? def.mobile() : def.desktop()),
      def.after?.(),
    )
  }

  render()
  onLayoutChange((layout, previous) => {
    if (layout.mobile !== previous.mobile) render()
  })
  return el
}

/** Shows `el` as the current section, or parks it above/below the current one. */
export function placeSection(el: HTMLElement, position: 'current' | 'above' | 'below') {
  el.classList.toggle('section-current', position === 'current')
  el.classList.toggle('section-above', position === 'above')
  el.classList.toggle('section-below', position === 'below')
  el.inert = position !== 'current'
}

/**
 * Renders a Figma frame at design size and scales it to the viewport (the
 * scale is the CSS variable --s, see layout.ts). The top NAV_HEIGHT design
 * pixels are hidden: the real navbar covers that strip.
 */
function stage(mobile: boolean, content: Child) {
  const frame = mobile ? FRAMES.mobile : FRAMES.desktop
  const visible = frame.height - NAV_HEIGHT
  return h(
    'div',
    {
      class: 'relative my-auto flex-none overflow-x-visible overflow-y-clip',
      style: { width: `calc(${frame.width}px * var(--s))`, height: `calc(${visible}px * var(--s))` },
    },
    h(
      'div',
      {
        class: 'absolute top-0 left-0 origin-top-left',
        style: { width: frame.width, height: frame.height, transform: `scale(var(--s)) translateY(${-NAV_HEIGHT}px)` },
      },
      content,
    ),
  )
}

type CornerName = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

/**
 * Pins its children, laid out in Figma frame coordinates like the stage, to a
 * corner of the section: the frame is scaled like the stage but anchored to
 * that corner, so a stripe that touches the screen edge in the mockup touches
 * it on any window shape. Top corners keep the strip under the navbar hidden.
 */
export function corner(at: CornerName, ...children: Child[]) {
  const frame = getLayout().mobile ? FRAMES.mobile : FRAMES.desktop
  const [vertical, horizontal] = at.split('-') as ['top' | 'bottom', 'left' | 'right']
  const originX = horizontal === 'left' ? 0 : frame.width
  const originY = vertical === 'top' ? NAV_HEIGHT : frame.height
  const style: Style = {
    width: frame.width,
    height: frame.height,
    [vertical]: 0,
    [horizontal]: 0,
    transform: 'scale(var(--s))',
    transformOrigin: `${originX}px ${originY}px`,
  }
  return h('div', { class: 'absolute', style }, ...children)
}
