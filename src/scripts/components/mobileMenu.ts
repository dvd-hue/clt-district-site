import { asset } from '../assets'
import { NAV_LINKS, SOCIAL_LINKS } from '../content'
import { h } from '../dom'
import { sectionHref } from '../navigation'
import { srcAttrs, themed } from '../theme'
import { themeSwitch } from './widgets'

const SOCIAL = 'absolute top-0 size-[60px] rounded-full'

/** Full-screen menu from "Menu Mobile - Claro/Escuro", a native <dialog>. */
export function createMobileMenu() {
  const close = () => dialog.close()

  const dialog: HTMLDialogElement = h(
    'dialog',
    {
      'aria-label': 'Menu',
      class:
        'm-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-header p-0 text-white backdrop:bg-transparent dark:bg-header-dark',
    },
    h(
      'div',
      { class: 'relative mx-auto h-[800px] w-[360px]' },
      h(
        'a',
        {
          class: 'absolute top-[13px] left-[14px] flex items-center gap-[13px] font-inria text-[16px] font-bold text-white no-underline',
          href: sectionHref('inicio'),
          on: { click: close },
        },
        h('img', { src: asset('logo.webp'), alt: '', class: 'h-[50px] w-[45px] object-cover' }),
        h('span', null, 'CLT DISTRICT'),
      ),
      h(
        'button',
        {
          type: 'button',
          class: 'absolute top-2 left-[292.5px] size-[60px] cursor-pointer border-0 bg-transparent p-0',
          'aria-label': 'Fechar menu',
          on: { click: close },
        },
        h('img', { src: asset('close-icon.svg'), alt: '' }),
      ),
      h(
        'nav',
        { class: 'absolute inset-x-0 top-[139px] flex flex-col items-center gap-10', 'aria-label': 'Seções' },
        NAV_LINKS.map((link) =>
          h(
            'a',
            { class: 'font-inria text-[24px] font-bold text-white no-underline', href: sectionHref(link.id), on: { click: close } },
            link.label,
          ),
        ),
      ),
      h(
        'div',
        {
          class:
            'absolute top-[518px] left-8 flex h-[66px] w-[296px] items-center justify-between rounded-[25px] bg-white pr-[37px] pl-[29px] font-inria text-[20px] font-bold text-header dark:bg-page-dark dark:text-white',
        },
        h('span', null, 'APARÊNCIA'),
        themeSwitch('menu').el,
      ),
      h(
        'div',
        { class: 'absolute top-[669px] left-[57px] h-[60px] w-[246px]' },
        h('img', { alt: '', ...srcAttrs(themed(asset('socials-menu-light.svg'), asset('socials-menu-dark.svg'))) }),
        h('a', { class: `${SOCIAL} left-0`, href: SOCIAL_LINKS.discord, 'aria-label': 'Discord' }),
        h('a', { class: `${SOCIAL} left-[93px]`, href: SOCIAL_LINKS.steam, 'aria-label': 'Steam' }),
        h('a', { class: `${SOCIAL} left-[186px]`, href: SOCIAL_LINKS.github, 'aria-label': 'GitHub' }),
      ),
    ),
  )

  return { el: dialog, open: () => dialog.showModal(), close }
}
