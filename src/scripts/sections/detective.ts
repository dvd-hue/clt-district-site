import { asset } from '../assets'
import { FILL, img, SHADOW_13, SHADOW_4, SHADOW_6, tex, tilt, type Rect } from '../components/primitives'
import { corner, type SectionDef } from '../components/section'
import { progressBar, scrollArrow } from '../components/widgets'
import { cls, h } from '../dom'
import { chapterPanel, comicIntro, comicMobileActions } from './comic'

/** Colours of the shared webcomic layout (comic.ts) in this section. */
const COMIC_COLORS =
  '[--comic-accent:#ffe265] [--comic-thumb:#e5be31] [--comic-heading:#ffe265] [--comic-note-title:#fff] [--comic-note-text:#fff] [--comic-btn-bg:#f6d32d] [--comic-btn-fg:#000]'

/** Yellow/black caution tape. */
const tape = (at: Rect, size: [number, number], transform: string) =>
  tilt({ at, size, transform, shape: cls('bg-black', SHADOW_13) }, tex({ src: asset('tex-caution-tape.webp') }))

const cover = (at: Rect) =>
  img({ at, src: asset('cover-detective.webp'), alt: 'Capa de Detetive da Distorção', fit: 'contain', class: SHADOW_4 })

const progress = (mobile: boolean) =>
  progressBar({
    track: mobile ? [5, 685, 350, 15] : [485, 932, 960, 15],
    fill: mobile ? 175 : 465,
    fillClass: 'border bg-[#76221f]',
    fillChildren: mobile ? undefined : tex({ src: asset('tex-progress-detective.webp') }),
    label: mobile ? { x: 6.98, y: 670, w: 154.674, text: 'PROGRESSO DO PROJETO' } : { x: 491, y: 916, text: 'PROGRESSO DO PROJETO' },
    knob: { at: mobile ? [160, 671, 47.592, 42] : [916, 917, 51, 45], src: asset('knob-detective.webp'), class: SHADOW_4 },
  })

/** "Distortion Detective - Claro" (185:2). */
const desktop = () => [
  progress(false),
  tilt(
    { at: [110.65, -22.54, 1038.14, 1029.202], size: [768.693, 699.226], transform: 'rotate(-39.78deg)', shape: SHADOW_6 },
    h('img', { alt: '', class: FILL, src: asset('brush-detective.webp') }),
  ),
  comicIntro(cover([530, 220, 229, 326])),
  chapterPanel(1204),
  scrollArrow({ cx: 960, y: 1010, src: asset('arrow-light-2.svg'), from: 'detetive-da-distorcao' }),
]

/** "Distortion Detective Mobile - Claro" (223:216). */
const mobile = () => [
  img({ at: [-6, 133, 371, 516], src: asset('brush-detective.webp'), class: SHADOW_6 }),
  comicMobileActions({ blurbY: 425, buttonsY: 519, title: 'Detetive da Distorção' }),
  cover([105.67, 193, 147, 209]),
  progress(true),
  scrollArrow({ cx: 180, y: 735, src: asset('arrow-light-2.svg'), from: 'detetive-da-distorcao' }),
]

/** Caution tapes leaving the screen at the top left and bottom right. */
const edgesDesktop = () => [
  corner('bottom-right', tape([1045, 894, 1100.02, 305.959], [80.311, 1107.124], 'rotate(-101.85deg)')),
  corner('top-left', tape([-251, -106, 1100.02, 305.959], [80.311, 1107.124], 'rotate(-101.85deg)')),
]

const edgesMobile = () => [
  corner('top-left', tape([-109, 51, 503.833, 155.7], [22.735, 515.585], 'rotate(-105.03deg)')),
  corner('bottom-left', tape([-41.77, 591.96, 456.923, 57.842], [22.735, 456.528], 'rotate(-94.42deg)')),
]

export const detectiveSection: SectionDef = {
  id: 'detetive-da-distorcao',
  label: 'Detetive da Distorção',
  class: COMIC_COLORS,
  desktop,
  mobile,
  edges: { desktop: edgesDesktop, mobile: edgesMobile },
}
