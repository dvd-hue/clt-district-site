import { box, text, type Rect } from '../components/primitives'
import { PILL, pillButton, sheet } from '../components/widgets'
import { CHAPTERS, COMIC_NOTE, COMIC_PROGRESS, PLACEHOLDER_BLURB } from '../content'
import { cls, h, type Child } from '../dom'

/*
 * Parts shared by the two webcomic sections (Leviatã and Detetive da
 * Distorção), which use the same layout in different colours: each section
 * sets the --comic-* variables (COMIC_COLORS in leviathan.ts / detective.ts).
 */

// TODO: point to the real reader.
export const READER_URL = '#'

function chapterRows(className?: string) {
  return h(
    'ol',
    { class: cls('m-0 flex list-none flex-col gap-1.5 p-0', className), 'aria-label': 'Capítulos traduzidos' },
    CHAPTERS.map((c) =>
      h(
        'li',
        null,
        h(
          'a',
          {
            href: READER_URL,
            class:
              'flex h-7 items-center bg-[linear-gradient(90deg,var(--comic-accent)_46.154%,#73737300)] pl-2.5 text-[16px] font-bold text-black no-underline hover:bg-[linear-gradient(90deg,#fff_46.154%,#73737300)]',
          },
          `${c.n}. ${c.title}`,
        ),
      ),
    ),
  )
}

const NOTE_BG = 'bg-[linear-gradient(90deg,#0000_0%,#000_13.462%,#000_88.462%,#0000_100%)]'

function noteText(className: string, style?: { left: number }) {
  return h(
    'div',
    { class: cls('flex flex-col text-[14px] font-bold text-(--comic-note-text)', className), style },
    h('strong', { class: 'text-[16px] text-(--comic-note-title)' }, COMIC_NOTE.title),
    COMIC_NOTE.lines.map((line) => h('span', null, line)),
  )
}

function comicNote(at: Rect, textX: number) {
  return box(at, { class: NOTE_BG }, noteText('absolute top-[18px] whitespace-nowrap', { left: textX }))
}

/** Chapter list, counter and the "IMPORTANTE" note on the right of the desktop frames. */
export function chapterPanel(noteX: number) {
  return [
    text({ as: 'h2', x: 1137, y: 277, class: 'text-[30px] font-bold text-(--comic-heading)' }, 'Capítulos'),
    box([1137, 316.36, 458, 2.703], { class: 'bg-(--comic-accent)' }),
    box(
      [1478, 284, 117, 25],
      { class: 'flex items-center justify-center bg-(--comic-accent) text-[20px] font-bold text-black' },
      h(
        'span',
        { 'aria-label': `${COMIC_PROGRESS.translated} de ${COMIC_PROGRESS.total} capítulos traduzidos` },
        `${COMIC_PROGRESS.translated}/${COMIC_PROGRESS.total}`,
      ),
    ),
    box([1140, 330, 454, 219], { class: 'chapter-scroll' }, chapterRows('w-[428px]')),
    comicNote([1140, 584, 441, 111], noteX - 1140),
  ]
}

/** Cover, blurb and the "INICIAR LEITURA" button of the desktop frames. */
export function comicIntro(cover: Child) {
  return [
    cover,
    text({ cx: 640.5, y: 570, w: 549, class: 'text-[20px] font-bold text-white' }, PLACEHOLDER_BLURB),
    pillButton({ at: [502, 666, 295, 36], color: PILL.comic, href: READER_URL }, 'INICIAR LEITURA'),
  ]
}

/** Blurb and the two buttons of the mobile frames; "CAPÍTULOS" opens the list in a sheet. */
export function comicMobileActions({ blurbY, buttonsY, title }: { blurbY: number; buttonsY: number; title: string }) {
  const chapters = sheet(
    { title: `${title} · ${COMIC_PROGRESS.translated}/${COMIC_PROGRESS.total}` },
    h('div', { class: 'chapter-scroll max-h-[50dvh]' }, chapterRows('w-full')),
    h('div', { class: cls(NOTE_BG, 'px-8 py-4') }, noteText('whitespace-normal')),
  )
  return [
    text({ cx: 178.79, y: blurbY, w: 233.577, class: 'text-[14px] font-bold text-white' }, PLACEHOLDER_BLURB),
    pillButton({ at: [26, buttonsY, 154, 24], color: PILL.comic, small: true, href: READER_URL }, 'INICIAR LEITURA'),
    pillButton({ at: [187, buttonsY, 154, 24], color: PILL.whiteBlack, small: true, onClick: chapters.open }, 'CAPÍTULOS'),
    chapters.el,
  ]
}
