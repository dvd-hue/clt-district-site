import { asset } from '../assets'
import { box, tex, text, tilt } from '../components/primitives'
import { corner, type SectionDef } from '../components/section'
import { pager } from '../components/widgets'
import { DEFAULT_MEMBER, TEAM, TRADEMARK_NOTICE, type Member } from '../content'
import { h, replaceChildren } from '../dom'
import { getLayout } from '../layout'
import { srcAttrs, themed, type Src } from '../theme'

const title = () => ['NOSSOS ', h('s', { class: 'font-light italic' }, 'ESCRAVOS'), ' TRABALHADORES']

function avatarSrc(member: Member, mobile = false): Src {
  if (member.avatar === 'taytots') return asset('avatar-taytots.webp')
  if (mobile) return asset('avatar-placeholder-mobile.webp')
  return themed(asset('avatar-placeholder-light.webp'), asset('avatar-placeholder-dark.webp'))
}

function displayName(m: Member) {
  return m.handle.replace(/[._]+$/, '').toUpperCase()
}

const handleLine = (m: Member) => `@${m.handle}${m.nickname ? ` · ${m.nickname}` : ''}`

const AVATAR_BUTTON =
  'absolute m-0 cursor-pointer rounded-full border-0 bg-transparent p-0 transition-transform duration-150 hover:scale-105 aria-pressed:scale-105'

/** One avatar of the grid; `select` opens its card. */
function avatar(m: Member, at: { left: number; top: number; size: number }, mobile: boolean, select: () => void, hover: boolean) {
  return h(
    'li',
    null,
    h(
      'button',
      {
        type: 'button',
        class: AVATAR_BUTTON,
        style: { left: at.left, top: at.top, width: at.size, height: at.size },
        'aria-label': `${m.handle}, ${m.role.toLowerCase()}`,
        on: hover ? { mouseenter: select, focus: select, click: select } : { click: select },
      },
      h('img', { alt: '', class: 'rounded-full', width: at.size, height: at.size, draggable: 'false', ...srcAttrs(avatarSrc(m, mobile)) }),
    ),
  )
}

/** Marks the selected avatar of a grid. */
function markPressed(grid: HTMLElement, index: number) {
  grid.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)))
}

/** Desktop grid ("Equipe - Claro", 186:48): 5 columns, 120px rows. */
const COLS = [602, 756, 910, 1064, 1218]
const ROW_Y = 290
const ROW_STEP = 120
const AVATAR = 100

const pos = (i: number) => ({ ax: COLS[i % COLS.length], ay: ROW_Y + Math.floor(i / COLS.length) * ROW_STEP })

function memberCard(member: Member, ax: number, ay: number) {
  // Cards of the lower rows open above the avatar so they stay on screen.
  const above = ay > ROW_Y + 2 * ROW_STEP
  const dy = above ? -290 : 0
  const arrowY = above ? ay - 6 : ay + 96

  return [
    tilt({ at: [ax - 96.9, ay + 93.89 + dy, 397.793, 202.216], size: [388, 180], transform: 'rotate(-3.33deg)', shape: 'bg-card-back' }),
    box(
      [ax + 54, arrowY, 16, 14],
      { style: above ? { transform: 'rotate(180deg)' } : undefined },
      h('img', {
        alt: '',
        class: 'absolute',
        style: { left: '6.7%', top: 0, width: '86.6%', height: '75%' },
        src: asset('tooltip-arrow-up.svg'),
      }),
    ),
    box([ax - 132, ay + 105 + dy, 388, 180], { class: 'rounded-[0_25px_0_15px] bg-card' }),
    box(
      [ax + 127, ay + 99 + dy, 135, 25],
      { class: 'flex items-center justify-center rounded-[15px] bg-white text-[20px] font-bold text-card-role' },
      member.role,
    ),
    text({ as: 'h3', cx: ax + 62.5, y: ay + 151 + dy, class: 'whitespace-nowrap text-[25px] font-bold text-card-name' }, displayName(member)),
    member.description &&
      text(
        { cx: ax + 62, y: ay + 183 + dy, w: 310, class: 'text-balance font-inria text-[15px] font-bold text-white' },
        member.description,
      ),
    text(
      {
        x: ax - 111,
        y: ay + 256 + dy,
        class: 'whitespace-nowrap rounded-[15px] bg-white px-2.5 py-[3px] text-[10px] font-bold text-card-role',
      },
      handleLine(member),
    ),
  ]
}

const titleBanner = (mobile: boolean) =>
  mobile
    ? [
        tilt({
          at: [14.46, 117, 329.637, 133.571],
          size: [332.298, 76.562],
          transform: 'rotate(9.88deg) scale(1, 0.99) skewX(8.18deg)',
          shape: 'bg-banner-yellow',
        }),
        box([7, 144.53, 347, 77], { class: 'bg-title-green' }, tex({ src: asset('tex-green-title.webp'), lightOnly: true })),
        text({ as: 'h2', cx: 179.96, y: 153, w: 331.913, class: 'text-[25px] font-bold text-white' }, title()),
      ]
    : [
        tilt({ at: [618.33, 112, 677.324, 133.571], size: [675.069, 76.67], transform: 'rotate(4.85deg) skewX(1.36deg)', shape: 'bg-banner-yellow' }),
        box([603, 139.53, 713, 77], { class: 'bg-title-green' }, tex({ src: asset('tex-green-title.webp'), lightOnly: true })),
        text({ as: 'h2', cx: 957, y: 156.53, class: 'whitespace-nowrap text-[36px] font-bold text-white' }, title()),
      ]

const desktop = () => {
  const card = h('div', { class: 'pointer-events-none', 'aria-live': 'polite' })
  const grid = h('ul', { class: 'm-0 list-none p-0', 'aria-label': 'Membros da equipe' })

  const select = (i: number) => {
    const { ax, ay } = pos(i)
    replaceChildren(card, memberCard(TEAM[i], ax, ay))
    markPressed(grid, i)
  }
  TEAM.forEach((m, i) => {
    const { ax, ay } = pos(i)
    grid.append(avatar(m, { left: ax, top: ay, size: AVATAR }, false, () => select(i), true))
  })
  select(DEFAULT_MEMBER)

  return [titleBanner(false), grid, card]
}

/** Yellow and green stripes leaving the screen at the bottom left. */
const edges = () =>
  corner(
    'bottom-left',
    tilt(
      {
        at: [-372, 475, 927.069, 616.443],
        size: [88.969, 1026.111],
        transform: 'rotate(-44.61deg) scale(1, 0.98) skewX(12.72deg)',
        shape: 'bg-banner-yellow',
      },
      tex({ src: asset('tex-yellow-stripe-2.webp') }),
    ),
    tilt(
      {
        at: [-156.94, 483.7, 509.205, 593.075],
        size: [97.55, 693.326],
        transform: 'rotate(-25.84deg) scale(1, 0.98) skewX(11.59deg)',
        shape: 'bg-banner-green',
      },
      tex({ src: asset('tex-green-stripe-2.webp'), lightOnly: true }),
    ),
  )

const MOBILE_COLS = [40.33, 143.83, 247.33]
const MOBILE_ROWS = [317, 422, 522]
const PER_PAGE = MOBILE_COLS.length * MOBILE_ROWS.length

/** "Equipe Mobile - Claro" (223:303): 3×3 pages, card above the grid. */
const mobile = () => {
  const pages = Math.ceil(TEAM.length / PER_PAGE)
  const card = h('div', { class: 'pointer-events-none', 'aria-live': 'polite' })
  const grid = h('ul', { class: 'm-0 list-none p-0', 'aria-label': 'Membros da equipe' })
  const dots = h('div')
  let page = Math.floor(DEFAULT_MEMBER / PER_PAGE)

  const select = (active: number) => {
    const member = TEAM[active]
    const slot = active - page * PER_PAGE
    const arrowCx = MOBILE_COLS[slot % 3] + 37.5
    replaceChildren(
      card,
      tilt({ at: [36.07, 170.38, 279.863, 136.787], size: [275.895, 127.992], transform: 'rotate(-1.84deg)', shape: 'bg-card-back' }),
      box([38.05, 174.78, 275.895, 127.992], { class: 'rounded-[0_25px_0_15px] bg-card' }),
      box(
        [222.22, 170.51, 95.994, 17.777],
        { class: 'flex items-center justify-center rounded-[15px] bg-white text-[14px] font-bold text-card-role' },
        member.role,
      ),
      text({ as: 'h3', cx: 176, y: 199, class: 'whitespace-nowrap text-[20px] font-bold text-card-name' }, displayName(member)),
      text(
        { cx: 178, y: 228, w: 256, class: 'text-balance font-inria text-[14px] font-bold text-white' },
        member.description ?? handleLine(member),
      ),
      box(
        [arrowCx - 8, 298, 16, 14],
        { style: { transform: 'rotate(180deg)' } },
        h('img', {
          alt: '',
          class: 'absolute',
          style: { left: '-18.3%', top: 0, width: '136.6%', height: '132.14%' },
          src: asset('tooltip-arrow-down.svg'),
        }),
      ),
    )
    markPressed(grid, slot)
  }

  const showPage = (p: number, active: number) => {
    const refocus = dots.contains(document.activeElement)
    page = p
    replaceChildren(
      grid,
      TEAM.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE).map((m, i) =>
        avatar(m, { left: MOBILE_COLS[i % 3], top: MOBILE_ROWS[Math.floor(i / 3)], size: 75 }, true, () => select(page * PER_PAGE + i), false),
      ),
    )
    replaceChildren(
      dots,
      pager({ count: pages, page, onChange: (n) => showPage(n, n * PER_PAGE), at: { cx: 175.17, y: 669 }, label: 'Páginas da equipe' }),
    )
    if (refocus) dots.querySelector<HTMLElement>('[aria-selected="true"]')?.focus()
    select(active)
  }
  showPage(page, DEFAULT_MEMBER)

  return [titleBanner(true), card, grid, dots]
}

/** Trademark footer: the bottom 71 design px of both Equipe frames, scaled like the stage. */
const footer = (mobile: boolean) =>
  h(
    'footer',
    {
      class: 'absolute inset-x-0 bottom-0 flex items-center justify-center bg-footer px-4',
      style: {
        height: 'calc(71px * var(--s))',
        fontSize: `max(9px, calc(${mobile ? 10 : 16}px * var(--s)))`,
      },
    },
    // Text box widths in the frames: one line on desktop, 280px on mobile.
    h(
      'p',
      { class: 'm-0 text-center text-[1em] text-white', style: { maxWidth: mobile ? 'calc(280px * var(--s))' : undefined } },
      TRADEMARK_NOTICE,
    ),
  )

export const teamSection: SectionDef = {
  id: 'equipe',
  label: 'Equipe',
  desktop,
  mobile,
  edges: { desktop: edges },
  after: () => footer(getLayout().mobile),
}
