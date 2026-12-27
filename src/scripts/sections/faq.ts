import { asset } from '../assets'
import { box, img, tex, text, tilt } from '../components/primitives'
import { corner, type SectionDef } from '../components/section'
import { pager, scrollArrow } from '../components/widgets'
import { FAQ } from '../content'
import { cls, h, replaceChildren } from '../dom'
import { themed } from '../theme'

/** Positions of the eight questions in "FAQ - Claro" (54:64): q = question, a = answer. */
const DESKTOP_ITEMS = [
  { q: [635, 306, 430], a: [635, 342] },
  { q: [635, 478, 620], a: [635, 510] },
  { q: [641.5, 641, 595], a: [626, 675] },
  { q: [635, 804, 430], a: [635, 840] },
  { q: [1285, 309, 430], a: [1285, 345] },
  { q: [1285, 478, 620], a: [1285, 510] },
  { q: [1291.5, 641, 595], a: [1276, 675] },
  { q: [1294.5, 804, 449], a: [1285, 840] },
] as const

/** Questions drawn on a green banner in the mockup. */
const HIGHLIGHTED = new Set([0, 6])

/** Classes of a question and its answer; highlighted ones sit on a banner, in white. */
const questionClass = (highlighted: boolean, mobile: boolean) =>
  cls('m-0 font-bold', mobile ? 'text-[14px]' : 'text-[25px]', highlighted ? 'text-white' : 'text-faq-q')
const answerClass = (highlighted: boolean, mobile: boolean) =>
  cls('m-0', mobile ? 'text-[14px]' : 'text-[25px]', highlighted ? 'text-white' : 'text-faq-a')

const TITLE = 'text-[25px] font-bold text-faq-title'
const SUBTITLE = 'text-[20px] font-bold text-faq-sub'

/** "FAQ - Claro/Escuro" (54:64 / 190:935). */
const desktop = () => [
  img({ at: [1671, 974, 121, 34], src: themed(asset('shadow-right-light.svg'), asset('shadow-dark.svg')), fit: 'fill' }),
  img({ at: [136, 966, 121, 34], src: themed(asset('shadow-left-light.svg'), asset('shadow-dark.svg')), fit: 'fill' }),

  // Banners behind the highlighted questions
  tilt({
    at: [965.86, 613.8, 631.571, 178.968],
    size: [629.177, 170.41],
    transform: 'rotate(-179.22deg) scale(1, -1) skewX(-0.04deg)',
    shape: 'bg-banner-yellow',
  }),
  tilt(
    {
      at: [963, 603, 637.283, 200.575],
      size: [629.083, 170.437],
      transform: 'rotate(-177.23deg) scale(1, -1) skewX(-0.24deg)',
      shape: 'bg-banner-green',
    },
    tex({ src: asset('tex-green-stripe.webp'), lightOnly: true }),
  ),
  tilt({ at: [318.86, 279.8, 631.571, 178.968], size: [629.177, 170.41], transform: 'rotate(-0.78deg) skewX(0.04deg)', shape: 'bg-banner-yellow' }),
  tilt(
    { at: [316, 269, 637.283, 200.575], size: [629.083, 170.437], transform: 'rotate(-2.77deg) skewX(0.24deg)', shape: 'bg-banner-green' },
    tex({ src: asset('tex-green-stripe-2.webp'), lightOnly: true }),
  ),

  text({ as: 'h2', cx: 957, y: 136, w: 356, class: TITLE }, 'Perguntas Frequentes'),
  text({ cx: 958, y: 172, w: 492, class: SUBTITLE }, 'Faust sabe de tudo.'),
  box([648, 205, 620, 5], { class: 'bg-faq-rule' }),

  FAQ.map((item, i) => {
    const pos = DESKTOP_ITEMS[i]
    const highlighted = HIGHLIGHTED.has(i)
    return h(
      'div',
      null,
      text({ as: 'h3', cx: pos.q[0], y: pos.q[1], w: pos.q[2], class: questionClass(highlighted, false) }, item.q),
      text({ cx: pos.a[0], y: pos.a[1], w: 602, class: answerClass(highlighted, false) }, item.a),
    )
  }),

  img({ at: [1625, 730, 196, 269], src: asset('chibi-right.webp') }),
  img({ at: [99, 730, 196, 269], src: asset('chibi-left.webp'), style: { transform: 'scaleX(-1)' } }),

  scrollArrow({ cx: 960, y: 1010, src: themed(asset('arrow-dark.svg'), asset('arrow-light.svg')), from: 'faq' }),
]

/** Blue stripes leaving the screen at the top left; yellow and green at the bottom right. */
const edges = () => [
  corner(
    'top-left',
    tilt(
      { at: [-146, -289, 830.671, 802.601], size: [1101.978, 53.127], transform: 'rotate(-43.92deg)', shape: 'bg-stripe' },
      tex({ src: asset('tex-stripe-wide.webp'), opacity: 0.61, tile: true, lightOnly: true }),
    ),
    tilt({ at: [-94.23, -257.81, 806.547, 777.547], size: [1101.978, 18.347], transform: 'rotate(-43.92deg)', shape: 'bg-stripe' }),
  ),
  corner(
    'bottom-right',
    tilt(
      { at: [1599.61, 756.79, 451.257, 520.363], size: [151, 541.483], transform: 'rotate(37.81deg)', shape: 'bg-banner-yellow' },
      tex({ src: asset('tex-yellow-stripe-2.webp') }),
    ),
    tilt(
      { at: [1519, 827, 514.997, 402.997], size: [151, 514.13], transform: 'rotate(57.6deg)', shape: 'bg-banner-green' },
      tex({ src: asset('tex-green-stripe-2.webp'), lightOnly: true }),
    ),
  ),
]

const PER_PAGE = 4

/** "FAQ Mobile - Claro" (223:256): four questions per page, the first on a banner. */
const mobile = () => {
  const pages = Math.ceil(FAQ.length / PER_PAGE)
  // Flow layout: a question that wraps pushes its answer down instead of overlapping it.
  const items = h('div', { 'aria-live': 'polite' })
  const dots = h('div')

  const show = (page: number) => {
    const refocus = dots.contains(document.activeElement)
    const shown = FAQ.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE)
    const [first, ...rest] = shown
    replaceChildren(
      items,
      box(
        [27.5, 252, 305, 108],
        { class: 'flex flex-col justify-center text-center' },
        h('h3', { class: questionClass(true, true) }, first.q),
        h('p', { class: answerClass(true, true) }, first.a),
      ),
      box(
        [33, 380, 294, 270],
        { class: 'flex flex-col justify-evenly text-center' },
        rest.map((item) =>
          h('div', null, h('h3', { class: questionClass(false, true) }, item.q), h('p', { class: answerClass(false, true) }, item.a)),
        ),
      ),
    )
    replaceChildren(dots, pager({ count: pages, page, onChange: show, at: { cx: 179.33, y: 659 }, label: 'Páginas de perguntas' }))
    if (refocus) dots.querySelector<HTMLElement>('[aria-selected="true"]')?.focus()
  }
  show(0)

  return [
    text({ as: 'h2', cx: 179.5, y: 127, w: 287, class: TITLE }, 'Perguntas Frequentes'),
    text({ cx: 179.5, y: 160, w: 267, class: SUBTITLE }, 'Faust sabe de tudo.'),
    box([10, 192, 337, 5], { class: 'bg-faq-rule' }),

    tilt({ at: [16, 242.64, 327.739, 126.578], size: [324.842, 121.488], transform: 'rotate(0.9deg) skewX(-0.48deg)', shape: 'bg-banner-yellow' }),
    tilt(
      { at: [17.19, 240, 325.354, 131.852], size: [325.11, 121.434], transform: 'rotate(-1.84deg) skewX(-1.64deg)', shape: 'bg-banner-green' },
      tex({ src: asset('tex-green-stripe-2.webp'), lightOnly: true }),
    ),

    items,
    dots,
    scrollArrow({ cx: 180, y: 732, src: asset('arrow-dark.svg'), from: 'faq' }),
  ]
}

export const faqSection: SectionDef = { id: 'faq', label: 'Perguntas Frequentes', desktop, mobile, edges: { desktop: edges } }
