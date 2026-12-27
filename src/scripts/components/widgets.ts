import type { SectionId } from '../content'
import { cls, h, type Child, type Style } from '../dom'
import { getPageSections } from '../navigation'
import { isDark, onThemeChange, srcAttrs, toggleTheme, type Src } from '../theme'
import { box, img, text, type Rect } from './primitives'

/**
 * The "next section" arrow at the bottom of each frame, leading from section
 * `from` to the one after it on this page. A work's own page has no next
 * section, so there it draws nothing. `y` is the top of Figma's 36px box.
 */
export function scrollArrow({ cx, y, src, from }: { cx: number; y: number; src: Src; from: SectionId }) {
  const sections = getPageSections()
  const next = sections[sections.indexOf(from) + 1]
  if (!next) return null
  return h(
    'a',
    {
      class: 'absolute m-0 flex size-11 items-center justify-center rounded-full transition-transform duration-200 hover:translate-y-1',
      href: `#${next}`,
      'aria-label': 'Ir para a próxima seção',
      style: { left: cx - 22, top: y - 4 },
    },
    h('img', { alt: '', class: 'rotate-90', width: 41, height: 36.82, draggable: 'false', ...srcAttrs(src) }),
  )
}

type ProgressOptions = {
  /** Outline of the full bar. */
  track: Rect
  /** Width of the filled part, in design pixels. */
  fill: number
  /** Colour and border width of the filled part. */
  fillClass: string
  fillChildren?: Child
  label: { x: number; y: number; text: string; w?: number }
  end?: { x: number; y: number; text: string }
  knob: { at: Rect; src: string; class?: string }
}

const PROGRESS_LABEL = 'whitespace-nowrap text-[12px] font-bold text-white'

export function progressBar({ track, fill, fillClass, fillChildren, label, end, knob }: ProgressOptions) {
  const [x, y, w, height] = track
  const percent = Math.round((fill / w) * 100)
  return h(
    'div',
    { role: 'progressbar', 'aria-label': label.text, 'aria-valuenow': percent, 'aria-valuemin': 0, 'aria-valuemax': 100 },
    box(track, { class: 'rounded-[25px] border-2 border-white' }),
    box([x, y, fill, height], { class: cls('overflow-hidden rounded-[25px] border-black', fillClass) }, fillChildren),
    text({ x: label.x, y: label.y, w: label.w, class: PROGRESS_LABEL }, label.text),
    end && text({ x: end.x, y: end.y, class: PROGRESS_LABEL }, end.text),
    img({ at: knob.at, src: knob.src, class: knob.class }),
  )
}

/** Colours of the rounded call-to-action buttons. */
export const PILL = {
  limbus: 'bg-dest-laran text-navy',
  whiteNavy: 'bg-white text-navy',
  whiteBlack: 'bg-white text-black',
  comic: 'bg-(--comic-btn-bg) text-(--comic-btn-fg)',
}

const PILL_BASE =
  'absolute m-0 flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[15px] border-0 p-0 font-inria font-bold no-underline drop-shadow-[0_4px_4px_#00000040] transition-[filter,translate] duration-150 hover:-translate-y-px hover:brightness-106 hover:drop-shadow-[0_6px_6px_#00000055]'

/** A rounded call-to-action button from the project pages: a link, or a button with `onClick`. */
export function pillButton(
  { at, color, small, href, onClick }: { at: Rect; color: string; small?: boolean; href?: string; onClick?: () => void },
  label: string,
) {
  const className = cls(PILL_BASE, color, small ? 'text-[14px]' : 'text-[20px]')
  const style: Style = { left: at[0], top: at[1], width: at[2], height: at[3] }
  if (onClick) return h('button', { type: 'button', class: className, style, on: { click: onClick } }, label)
  return h('a', { class: className, style, href: href ?? '#' }, label)
}

export type SwitchTone = 'blue' | 'black' | 'limbus'

/** Knob colour of each navbar's switch in the design, light and dark. */
const KNOB_COLOR: Record<SwitchTone, string> = {
  blue: '[--sw-knob:#2f4daf] dark:[--sw-knob:#fff]',
  black: '[--sw-knob:#000] dark:[--sw-knob:#fff]',
  limbus: '[--sw-knob:#2f4daf] dark:[--sw-knob:#273f8c]',
}

/** Light/dark toggle. `setTone` picks the knob colour used by each navbar in the design. */
export function themeSwitch(variant: 'nav' | 'menu' = 'nav') {
  const menu = variant === 'menu'
  const base = cls(
    'group relative h-[33px] w-[75px] flex-none cursor-pointer rounded-[16.5px] bg-white p-0 transition-colors duration-200 dark:bg-page-dark',
    menu ? 'border-2 border-header dark:border-white' : 'mt-[7px] border-0',
  )
  const button = h(
    'button',
    { type: 'button', role: 'switch', 'aria-label': 'Modo escuro', on: { click: toggleTheme } },
    h('span', {
      class: cls(
        'absolute h-[25px] w-[27px] rounded-full bg-(--sw-knob) transition-[translate,background-color] duration-200',
        menu ? 'top-0.5 left-0.5 group-aria-checked:translate-x-[38px]' : 'top-1 left-1 group-aria-checked:translate-x-[39px]',
      ),
    }),
  )
  const setTone = (tone: SwitchTone) => {
    button.className = cls(base, KNOB_COLOR[tone])
  }
  const sync = () => button.setAttribute('aria-checked', String(isDark()))
  setTone('blue')
  sync()
  onThemeChange(sync)
  return { el: button, setTone }
}

/** Page dots used by the mobile FAQ and team carousels. */
export function pager({
  count,
  page,
  onChange,
  at,
  label,
}: {
  count: number
  page: number
  onChange: (page: number) => void
  at: { cx: number; y: number }
  label: string
}) {
  return h(
    'div',
    { class: 'absolute m-0 flex -translate-x-1/2 gap-[9px]', style: { left: at.cx, top: at.y }, role: 'tablist', 'aria-label': label },
    Array.from({ length: count }, (_, i) =>
      h('button', {
        type: 'button',
        role: 'tab',
        'aria-selected': String(i === page),
        'aria-label': `Página ${i + 1}`,
        class: 'size-[15px] cursor-pointer rounded-full border-0 bg-dot p-0 aria-selected:bg-dot-active',
        on: { click: () => onChange(i) },
      }),
    ),
  )
}

/** A native <dialog> used on mobile for the lists that don't fit the 360px frame. */
export function sheet({ title, class: className }: { title: string; class?: string }, ...content: Child[]) {
  const dialog: HTMLDialogElement = h(
    'dialog',
    {
      'aria-label': title,
      class: cls(
        'm-auto max-h-[80dvh] w-[min(92vw,420px)] rounded-2xl border-0 bg-sheet p-0 text-white backdrop:bg-[#000000a0]',
        className,
      ),
      on: { click: (e) => e.target === dialog && dialog.close() },
    },
    h(
      'div',
      { class: 'flex max-h-[80dvh] flex-col gap-4 p-5' },
      h(
        'div',
        { class: 'flex items-center justify-between' },
        h('h2', { class: 'm-0 text-[20px] font-bold' }, title),
        h(
          'button',
          {
            type: 'button',
            class: 'cursor-pointer border-0 bg-transparent px-1 text-[32px] leading-none text-white',
            'aria-label': 'Fechar',
            on: { click: () => dialog.close() },
          },
          '×',
        ),
      ),
      ...content,
    ),
  )
  return { el: dialog, open: () => dialog.showModal() }
}
