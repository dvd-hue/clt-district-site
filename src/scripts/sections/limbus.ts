import { asset } from '../assets'
import { box, img, SHADOW_4, SHADOW_6, tex, text, tilt } from '../components/primitives'
import { corner, type SectionDef } from '../components/section'
import { PILL, pillButton, progressBar, scrollArrow, sheet } from '../components/widgets'
import { LIMBUS_UPDATE, PLACEHOLDER_BLURB } from '../content'
import { cls, h } from '../dom'

// TODO: point to the real download page.
const TRANSLATION_URL = '#'

const BLURB = 'text-[20px] font-bold text-white'

function updateList(className?: string) {
  return h(
    'div',
    { class: cls('space-y-6 font-bold text-white', className) },
    LIMBUS_UPDATE.groups.map((group) =>
      h(
        'div',
        null,
        h('h3', { class: 'm-0' }, group.heading),
        h(
          'ul',
          { class: 'm-0 list-disc pl-[30px]' },
          group.items.map((item) => h('li', null, item)),
        ),
      ),
    ),
  )
}

const progress = (mobile: boolean) =>
  progressBar({
    track: mobile ? [5, 687, 347, 15] : [485, 930, 960, 15],
    fill: mobile ? 174.375 : 465,
    fillClass: 'border bg-header',
    fillChildren: tex({ src: asset('tex-progress-limbus.webp'), opacity: 0.61, tile: true }),
    label: mobile ? { x: 10.28, y: 672, w: 163.636, text: 'PROGRESSO DO PROJETO' } : { x: 491, y: 914, text: 'PROGRESSO DO PROJETO' },
    end: mobile ? undefined : { x: 1315, y: 914, text: 'CANTO 4 COMPLETO' },
    knob: { at: mobile ? [162.3, 670, 50.674, 50] : [925, 913, 50, 50], src: asset('logo.webp') },
  })

/** "Limbus Company - Claro/Escuro" (54:110 / 190:1089). */
const desktop = () => [
  progress(false),

  img({ at: [231, 112, 872, 776], src: asset('brush-limbus.webp'), class: SHADOW_6 }),
  img({ at: [439, 300, 454, 222.872], src: asset('logo-limbus.webp'), alt: 'Limbus Company', class: SHADOW_4 }),
  pillButton({ at: [518, 666, 295, 36], color: PILL.limbus, href: TRANSLATION_URL }, 'ACESSAR TRADUÇÃO'),
  text({ cx: 664.5, y: 550, w: 549, class: BLURB }, PLACEHOLDER_BLURB),

  // Latest update
  box([1137, 316.36, 458, 2.703], { class: 'bg-white' }),
  text({ x: 1137, y: 257, class: 'text-[20px] font-bold text-dest-laran' }, 'Última atualização'),
  text({ as: 'h2', x: 1137, y: 276.92, class: 'text-[30px] font-bold text-white' }, LIMBUS_UPDATE.title),
  box([1148, 338, 447, 431], {}, updateList('text-[20px]')),
  h(
    'a',
    { class: 'absolute m-0 text-[16px] font-bold text-gold no-underline hover:underline', style: { left: 1512, top: 786 }, href: TRANSLATION_URL },
    'VER TUDO',
  ),

  scrollArrow({ cx: 960, y: 1010, src: asset('arrow-light.svg'), from: 'limbus-company' }),
]

/** "Limbus Company Mobile - Claro" (223:128). */
const mobile = () => {
  const updates = sheet({ title: LIMBUS_UPDATE.title, class: 'bg-navy' }, updateList('overflow-y-auto text-[16px]'))
  return [
    img({ at: [-6, 110, 371, 516], src: asset('brush-limbus.webp'), class: SHADOW_6 }),
    img({ at: [31, 231, 298, 148], src: asset('logo-limbus.webp'), alt: 'Limbus Company' }),
    pillButton({ at: [26, 482, 154, 24], color: PILL.limbus, small: true, href: TRANSLATION_URL }, 'ACESSAR TRADUÇÃO'),
    pillButton({ at: [187, 482, 154, 24], color: PILL.whiteNavy, small: true, onClick: updates.open }, 'ATUALIZAÇÕES'),
    text({ cx: 178.79, y: 378.99, w: 233.577, class: 'text-[14px] font-bold text-white' }, PLACEHOLDER_BLURB),
    progress(true),
    scrollArrow({ cx: 180, y: 732, src: asset('arrow-dark.svg'), from: 'limbus-company' }),
    updates.el,
  ]
}

/** Yellow and green ribbons leaving the screen at the top left. */
const edgesDesktop = () =>
  corner(
    'top-left',
    tilt(
      { at: [-83, -150, 473.021, 513.076], size: [87.91, 610.392], transform: 'rotate(41.89deg)', shape: cls('bg-banner-yellow', SHADOW_6) },
      tex({ src: asset('tex-yellow-stripe.webp') }),
    ),
    tilt(
      { at: [-81, -169.42, 654.974, 456.889], size: [81.678, 723.92], transform: 'rotate(57.6deg)', shape: cls('bg-banner-green', SHADOW_4) },
      tex({ src: asset('tex-green-stripe.webp') }),
    ),
  )

const edgesMobile = () =>
  corner(
    'top-left',
    tilt(
      {
        at: [-68, 8, 239.178, 242.988],
        size: [42.066, 301.239],
        transform: 'rotate(63.5deg) scale(1, 0.96) skewX(16.47deg)',
        shape: cls('bg-banner-yellow', SHADOW_6),
      },
      tex({ src: asset('tex-yellow-stripe.webp') }),
    ),
    tilt(
      {
        at: [-56.36, 16.94, 302.284, 191.639],
        size: [42.042, 329.832],
        transform: 'rotate(77.91deg) scale(1, 0.97) skewX(15.07deg)',
        shape: cls('bg-banner-green', SHADOW_4),
      },
      tex({ src: asset('tex-green-stripe.webp') }),
    ),
  )

export const limbusSection: SectionDef = {
  id: 'limbus-company',
  label: 'Limbus Company',
  desktop,
  mobile,
  edges: { desktop: edgesDesktop, mobile: edgesMobile },
}
