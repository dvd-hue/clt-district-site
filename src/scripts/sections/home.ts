import { asset } from '../assets'
import { box, FILL, img, tex, text, tilt } from '../components/primitives'
import { corner, type SectionDef } from '../components/section'
import { scrollArrow } from '../components/widgets'
import { h } from '../dom'
import { srcAttrs, themed } from '../theme'

const BOOK_TRANSFORM = 'rotate(37.42deg) skewX(4.77deg)'

const intro = () => [
  'A ',
  h('strong', null, 'CLT District'),
  ' é uma equipe independente dedicada a tornar acessiveis as obras da ',
  h('strong', null, 'Project Moon'),
  ' para o público brasileiro, desde seus jogos até webcomics. Nosso trabalho é feito de fã para fã e não tem fins lucrativos.',
]

/** "Página Inicial - Claro/Escuro" (54:11 / 190:868). */
const desktop = () => [
  // Welcome banner
  tilt(
    { at: [1139.83, 497, 515.955, 112], size: [513.704, 76.67], transform: 'rotate(3.95deg) skewX(1.36deg)', shape: 'bg-banner-yellow' },
    tex({ src: asset('tex-yellow-banner.webp') }),
  ),
  box([1098, 514, 609, 77], { class: 'bg-banner-green' }, tex({ src: asset('tex-green-banner.webp') })),
  text({ as: 'h1', cx: 1397.67, y: 529, w: 547, class: 'text-[40px] font-bold text-white' }, 'Boas-vindas à CLT District!'),
  text({ cx: 1404, y: 632, w: 620, class: 'text-[20px] text-ink' }, intro()),

  // "MODELO CARTEIRA": the CLT booklet
  h(
    'div',
    { role: 'img', 'aria-label': 'Carteira da CLT District' },
    img({ at: [363.51, 847.37, 541.45, 33.634], src: themed(asset('book-shadow-light.svg'), asset('book-shadow-dark.svg')) }),
    tilt(
      { at: [599.5, 179, 28.929, 34.366], size: [18.271, 27.702], transform: 'rotate(34.75deg) skewX(4.59deg)' },
      h('img', { alt: '', class: FILL, ...srcAttrs(themed(asset('book-clasp-light.svg'), asset('book-clasp-dark.svg'))) }),
    ),
    tilt({ at: [338.28, 183.75, 605.716, 686.318], size: [409.806, 519.396], transform: BOOK_TRANSFORM, shape: 'bg-book-back' }),
    tilt({ at: [362.18, 202.9, 565.831, 644.127], size: [378.07, 492.188], transform: BOOK_TRANSFORM, shape: 'bg-book-page-1' }),
    tilt({ at: [367.45, 208.66, 552.664, 634.054], size: [361.492, 492.188], transform: BOOK_TRANSFORM, shape: 'bg-book-page-2' }),
    tilt({ at: [358.48, 207.83, 553.744, 634.879], size: [362.851, 492.188], transform: BOOK_TRANSFORM, shape: 'bg-book-page-3' }),
    tilt(
      { at: [325, 195.92, 592.9, 675.784], size: [394.823, 517.697], transform: BOOK_TRANSFORM, shape: 'overflow-hidden bg-book-cover' },
      tex({ src: asset('tex-book-cover.webp'), opacity: 0.6 }),
    ),
    tilt(
      { at: [423.9, 603.24, 220.63, 184.539], size: [252.656, 36.92], transform: 'rotate(37.4deg) skewX(4.76deg)' },
      h('span', { class: 'block whitespace-nowrap text-[36px] font-bold text-book-title' }, 'CLT DISTRICT'),
    ),
    img({ at: [529.26, 375.63, 217.054, 244.924], src: asset('book-circle.svg'), fit: 'fill' }),
    tilt(
      { at: [467.69, 312.67, 340.659, 371.578], size: [256.119, 266.159], transform: 'rotate(32.02deg) skewX(4.37deg)' },
      h('img', {
        alt: '',
        class: 'absolute',
        style: { left: '2.45%', top: 0, width: '95.1%', height: '90.45%' },
        ...srcAttrs(themed(asset('book-star-light.svg'), asset('book-star-dark.svg'))),
      }),
    ),
  ),

  scrollArrow({ cx: 960, y: 1009, src: asset('arrow-dark.svg'), from: 'inicio' }),
]

/** Blue stripes leaving the screen at the bottom right. */
const edges = () =>
  corner(
    'bottom-right',
    tilt(
      { at: [1213.36, 557.1, 830.671, 802.601], size: [1101.978, 53.127], transform: 'rotate(-43.92deg)', shape: 'bg-stripe' },
      tex({ src: asset('tex-stripe-wide.webp'), opacity: 0.61, tile: true, lightOnly: true }),
    ),
    tilt(
      { at: [1265.13, 588.29, 806.547, 777.547], size: [1101.978, 18.347], transform: 'rotate(-43.92deg)', shape: 'bg-stripe' },
      tex({ src: asset('tex-stripe-thin.webp'), opacity: 0.61, lightOnly: true }),
    ),
  )

/** "Página Inicial Mobile - Claro" (223:63). */
const mobile = () => [
  img({ at: [41.33, 123, 270, 302], src: asset('carteira.webp'), alt: 'Carteira da CLT District' }),
  tilt(
    { at: [46.3, 445, 259.683, 90], size: [259.499, 61.572], transform: 'rotate(6.29deg) skewX(4.67deg)', shape: 'bg-banner-yellow' },
    tex({ src: asset('tex-yellow-banner.webp') }),
  ),
  box([25.17, 456, 307, 68], { class: 'bg-banner-green' }, tex({ src: asset('tex-green-banner.webp') })),
  text({ as: 'h1', cx: 179.5, y: 459, w: 214, class: 'text-[25px] font-bold text-white' }, 'Boas-vindas à CLT District!'),
  text({ cx: 179.5, y: 556, w: 333, class: 'text-[14px] text-ink' }, intro()),
  scrollArrow({ cx: 180, y: 732, src: asset('arrow-dark.svg'), from: 'inicio' }),
]

export const homeSection: SectionDef = { id: 'inicio', label: 'Início', desktop, mobile, edges: { desktop: edges } }
