import { cls, h, type Child, type Style } from '../dom'
import { srcAttrs, type Src } from '../theme'

/*
 * Building blocks for the collage compositions. Coordinates are Figma design
 * pixels inside a scaled stage (see section.ts), so they are copied as-is
 * from the frames.
 */

/** [left, top, width, height] in design pixels. */
export type Rect = [number, number, number, number]

const rect = ([left, top, width, height]: Rect): Style => ({ left, top, width, height })

/** Drop shadows used across the mockup. */
export const SHADOW_4 = 'drop-shadow-[0_4px_4px_#00000040]'
export const SHADOW_6 = 'drop-shadow-[0_6px_4px_#00000040]'
export const SHADOW_13 = 'drop-shadow-[0_13px_4px_#00000040]'

/** Classes of an image that fills its (transformed) parent. */
export const FILL = 'pointer-events-none absolute inset-0 size-full object-cover'

type BoxOptions = { class?: string; style?: Style; tag?: 'div' | 'span' }

/** An absolutely positioned block. */
export function box(at: Rect, options: BoxOptions = {}, ...children: Child[]) {
  return h(options.tag ?? 'div', { class: cls('absolute m-0', options.class), style: { ...rect(at), ...options.style } }, ...children)
}

type TiltOptions = {
  /** Bounding box of the transformed shape. */
  at: Rect
  /** Size of the shape before it is transformed. */
  size: [number, number]
  /** CSS transform applied to the shape, e.g. `rotate(37deg) skewX(4deg)`. */
  transform: string
  class?: string
  /** Classes of the transformed shape (colours, shadow). */
  shape?: string
  shapeStyle?: Style
}

/**
 * A rotated/skewed shape centred in its bounding box, which is how Figma
 * exports transformed layers: `at` is the bounding box, `size` the shape.
 */
export function tilt({ at, size, transform, class: className, shape, shapeStyle }: TiltOptions, ...children: Child[]) {
  return h(
    'div',
    { class: cls('absolute m-0 flex items-center justify-center', className), style: rect(at) },
    h('div', { class: cls('relative flex-none', shape), style: { width: size[0], height: size[1], transform, ...shapeStyle } }, ...children),
  )
}

type TexOptions = {
  src: string
  opacity?: number
  /** Repeat the texture as a 1024px tile instead of covering the shape. */
  tile?: boolean
  /** Hide the texture in dark mode (the dark frames use a flat colour there). */
  lightOnly?: boolean
}

/** A texture layer over a shape's background colour. */
export function tex({ src, opacity = 1, tile, lightOnly }: TexOptions) {
  const className = cls(FILL, lightOnly && 'dark:hidden')
  if (tile) {
    return h('div', {
      'aria-hidden': 'true',
      class: cls(className, 'bg-size-[1024px_1024px] bg-top-left bg-repeat'),
      style: { opacity, backgroundImage: `url("${src}")` },
    })
  }
  return h('img', { alt: '', 'aria-hidden': 'true', class: className, style: { opacity }, src })
}

type ImgOptions = {
  at: Rect
  src: Src
  /** Decorative unless given. */
  alt?: string
  class?: string
  style?: Style
  fit?: 'cover' | 'contain' | 'fill'
}

/** An absolutely positioned image. */
export function img({ at, src, alt = '', class: className, style, fit = 'cover' }: ImgOptions) {
  return h('img', {
    alt,
    'aria-hidden': alt ? undefined : 'true',
    class: cls('absolute m-0', className),
    style: { ...rect(at), objectFit: fit, ...style },
    draggable: 'false',
    ...srcAttrs(src),
  })
}

type TextOptions = {
  /** Horizontal centre of the text block. */
  cx?: number
  /** Left edge (use instead of `cx` for left-aligned text). */
  x?: number
  y: number
  w?: number
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span'
  class?: string
  style?: Style
}

/** Absolutely positioned text, either centred on `cx` or starting at `x`. */
export function text({ cx, x, y, w, as = 'p', class: className, style }: TextOptions, ...children: Child[]) {
  const centred = cx !== undefined
  return h(
    as,
    {
      class: cls('absolute m-0', centred && '-translate-x-1/2 text-center', className),
      style: { top: y, width: w, left: centred ? cx : x, ...style },
    },
    ...children,
  )
}
