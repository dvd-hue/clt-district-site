import { asset } from '../assets'
import { NAV_LINKS, SOCIAL_LINKS, type SectionId } from '../content'
import { h } from '../dom'
import { getLayout, onLayoutChange } from '../layout'
import { getCurrentSection, onSectionChange, sectionHref } from '../navigation'
import { getTheme, onThemeChange } from '../theme'
import { createMobileMenu } from './mobileMenu'
import { themeSwitch } from './widgets'

type NavVariant = 'blue' | 'limbus' | 'black'

/** Navbar style of each section in the mockup. */
const NAV_VARIANT: Record<SectionId, NavVariant> = {
  inicio: 'blue',
  'limbus-company': 'limbus',
  leviata: 'black',
  'detetive-da-distorcao': 'black',
  faq: 'blue',
  equipe: 'blue',
}

type Art = { bg?: string; discord: string }

/** Navbar artwork per section and theme: each section of the mockup has its own navbar. */
const NAV_ART: Record<SectionId, { light: Art; dark: Art }> = {
  inicio: {
    light: { bg: 'navbar-blue-light.webp', discord: 'icon-discord-home.svg' },
    dark: { bg: 'navbar-blue-dark.webp', discord: 'icon-discord-home.svg' },
  },
  'limbus-company': {
    light: { bg: 'navbar-limbus-light.webp', discord: 'icon-discord-blue.svg' },
    dark: { bg: 'navbar-limbus-dark.webp', discord: 'icon-discord-dark.svg' },
  },
  leviata: {
    light: { bg: 'navbar-black.webp', discord: 'icon-discord-black.svg' },
    dark: { bg: 'navbar-black.webp', discord: 'icon-discord-black.svg' },
  },
  'detetive-da-distorcao': {
    light: { bg: 'navbar-black.webp', discord: 'icon-discord-black.svg' },
    dark: { bg: 'navbar-black.webp', discord: 'icon-discord-black.svg' },
  },
  faq: {
    light: { bg: 'navbar-blue-light.webp', discord: 'icon-discord-blue.svg' },
    dark: { bg: 'navbar-blue-dark-2.webp', discord: 'icon-discord-dark.svg' },
  },
  equipe: {
    light: { bg: 'navbar-blue-light.webp', discord: 'icon-discord-blue.svg' },
    dark: { bg: 'navbar-blue-dark-2.webp', discord: 'icon-discord-dark.svg' },
  },
}

/** The mobile frames use their own (narrower) navbar textures. */
const MOBILE_NAV_BG: Record<NavVariant, { light?: string; dark?: string }> = {
  blue: { light: 'navbar-mobile-blue.webp', dark: 'navbar-blue-dark-2.webp' },
  limbus: { light: 'navbar-mobile-limbus.webp', dark: 'navbar-limbus-dark.webp' },
  black: {},
}

const NAV_LINK =
  'whitespace-nowrap font-inria text-[20px] font-bold text-white no-underline underline-offset-[6px] hover:underline'

/**
 * The fixed navbar. Its look follows the current section and the theme; below
 * the `nav` breakpoint the links and actions give way to the hamburger, which
 * opens the mobile menu.
 */
export function createNavbar() {
  const menu = createMobileMenu()
  const bg = h('img', { class: 'absolute inset-0 -z-10 size-full object-cover', alt: '', 'aria-hidden': 'true' })
  const discord = h('img', { alt: '', width: 40, height: 40 })
  const menuIcon = h('img', { alt: '' })
  const toggle = themeSwitch()

  const links = NAV_LINKS.map((link) => ({ id: link.id, el: h('a', { class: NAV_LINK, href: sectionHref(link.id) }, link.label) }))

  const menuButton = h(
    'button',
    {
      type: 'button',
      class: 'ml-auto -mr-2 size-[60px] cursor-pointer border-0 bg-transparent p-0 nav:hidden',
      'aria-label': 'Abrir menu',
      'aria-expanded': 'false',
      on: { click: () => menu.open() },
    },
    menuIcon,
  )
  menu.el.addEventListener('close', () => menuButton.setAttribute('aria-expanded', 'false'))
  menuButton.addEventListener('click', () => menuButton.setAttribute('aria-expanded', 'true'))

  const header = h(
    'header',
    { class: 'fixed inset-x-0 top-0 z-50 isolate flex h-20 items-center pr-[21px] pb-[6px] pl-[13px] max-md:pl-[7px]' },
    bg,
    h(
      'a',
      {
        class:
          'flex items-center gap-4 whitespace-nowrap font-inria text-[20px] font-bold text-white no-underline max-md:gap-2 max-md:text-[16px]',
        href: sectionHref('inicio'),
      },
      h('img', { src: asset('logo.webp'), alt: '', class: 'size-[50px] object-cover max-md:w-[45px]' }),
      h('span', null, 'CLT DISTRICT'),
    ),
    h(
      'nav',
      { class: 'absolute top-6 left-1/2 hidden translate-x-[calc(-50%-42.5px)] gap-9 nav:flex', 'aria-label': 'Seções' },
      links.map((l) => l.el),
    ),
    menuButton,
    h(
      'div',
      { class: 'ml-auto hidden items-start self-start pt-[13px] nav:flex' },
      h('a', { class: 'mt-px mr-[11px] hover:opacity-90', href: SOCIAL_LINKS.discord, 'aria-label': 'Discord' }, discord),
      h(
        'span',
        { class: 'relative mr-10 hover:opacity-90' },
        h('img', { src: asset('icons-steam-github.svg'), alt: '', width: 92, height: 40 }),
        h('a', { class: 'absolute top-0 left-0 h-10 w-[42px]', href: SOCIAL_LINKS.steam, 'aria-label': 'Steam' }),
        h('a', { class: 'absolute top-0 right-0 h-10 w-[42px]', href: SOCIAL_LINKS.github, 'aria-label': 'GitHub' }),
      ),
      toggle.el,
    ),
  )

  const update = () => {
    const id = getCurrentSection()
    const theme = getTheme()
    const variant = NAV_VARIANT[id]
    const art = NAV_ART[id][theme]
    const black = variant === 'black'

    header.classList.toggle('bg-black', black)
    header.classList.toggle('bg-header', !black)
    const image = getLayout().mobile ? MOBILE_NAV_BG[variant][theme] : art.bg
    bg.hidden = !image
    if (image) bg.src = asset(image)
    discord.src = asset(art.discord)
    menuIcon.src = asset(black ? 'menu-icon-2.svg' : 'menu-icon.svg')
    menuButton.classList.toggle('-mt-[6px]', black)
    toggle.setTone(black ? 'black' : variant === 'limbus' && theme === 'dark' ? 'limbus' : 'blue')
    for (const link of links) {
      if (link.id === id) link.el.setAttribute('aria-current', 'true')
      else link.el.removeAttribute('aria-current')
    }
  }

  update()
  onSectionChange(update)
  onThemeChange(update)
  onLayoutChange((layout) => {
    update()
    // The menu only exists with the compact navbar; widening the window closes it.
    if (!layout.compactNav) menu.close()
  })

  return [header, menu.el]
}
