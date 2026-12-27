/**
 * A tiny helper to build DOM elements from TypeScript, so the markup of each
 * section reads top to bottom like HTML:
 *
 *   h('a', { class: 'font-bold text-white', href: '#faq' }, 'FAQ')
 *
 * Numbers in `style` are pixels (except for unitless properties such as
 * opacity), like the coordinates copied from the Figma frames.
 */

export type Child = Node | string | number | false | null | undefined | Child[]

export type Style = Record<string, string | number | undefined>

type Listeners = { [K in keyof HTMLElementEventMap]?: (event: HTMLElementEventMap[K]) => void }

export type Props = {
  class?: string | false | null
  style?: Style
  on?: Listeners
  [attribute: string]: unknown
}

const UNITLESS = new Set(['opacity', 'z-index', 'flex', 'flex-grow', 'flex-shrink', 'font-weight', 'line-height', 'scale'])

const kebab = (name: string) => (name.startsWith('--') ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`))

/** Sets inline styles; numbers become pixels unless the property is unitless. */
export function setStyle(el: HTMLElement | SVGElement, style: Style) {
  for (const [key, value] of Object.entries(style)) {
    const name = kebab(key)
    if (value === undefined) el.style.removeProperty(name)
    else el.style.setProperty(name, typeof value === 'number' && !UNITLESS.has(name) ? `${value}px` : String(value))
  }
}

/** Joins class names, skipping empty ones. */
export function cls(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(' ')
}

export function append(parent: Node, ...children: Child[]) {
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue
    if (Array.isArray(child)) append(parent, ...child)
    else parent.appendChild(child instanceof Node ? child : document.createTextNode(String(child)))
  }
}

/** Creates an element with attributes, inline styles, listeners and children. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props?: Props | null,
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag)
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined || value === null || value === false) continue
    if (key === 'class') el.className = String(value)
    else if (key === 'style') setStyle(el, value as Style)
    else if (key === 'on') {
      for (const [type, listener] of Object.entries(value as Listeners)) {
        el.addEventListener(type, listener as EventListener)
      }
    } else el.setAttribute(key, value === true ? '' : String(value))
  }
  append(el, ...children)
  return el
}

/** Replaces all the children of `el`. */
export function replaceChildren(el: Element, ...children: Child[]) {
  el.replaceChildren()
  append(el, ...children)
}
