import { asset } from '../assets'
import { box, FILL, img, SHADOW_4, SHADOW_6, tex, tilt, type Rect } from '../components/primitives'
import { corner, type SectionDef } from '../components/section'
import { progressBar, scrollArrow } from '../components/widgets'
import { cls, h } from '../dom'
import { chapterPanel, comicIntro, comicMobileActions } from './comic'

/** Colours of the shared webcomic layout (comic.ts) in this section. */
const COMIC_COLORS =
  '[--comic-accent:#d9d9d9] [--comic-thumb:#d9d9d9] [--comic-heading:#fff] [--comic-note-title:#e3e3e3] [--comic-note-text:#c2c2c2] [--comic-btn-bg:#000] [--comic-btn-fg:#fff]'

/** The cover art is cropped out of a wider image, as in the Figma layer. */
const cover = (at: Rect) =>
  box(
    at,
    { class: cls('overflow-hidden', SHADOW_4) },
    h('img', {
      alt: 'Capa de Leviatã',
      src: asset('cover-leviathan.webp'),
      class: 'absolute',
      style: { height: '103.07%', width: '260.84%', left: '-80.42%', top: '-1.53%' },
    }),
  )

const progress = (mobile: boolean) =>
  progressBar({
    track: mobile ? [5, 685, 350, 15] : [485, 932, 960, 15],
    fill: mobile ? 169.531 : 465,
    fillClass: 'border-[0.5px] bg-white',
    fillChildren: tex({ src: asset('tex-progress-leviathan.webp') }),
    label: mobile ? { x: 6.98, y: 670, w: 154.674, text: 'PROGRESSO DO PROJETO' } : { x: 491, y: 916, text: 'PROGRESSO DO PROJETO' },
    knob: { at: mobile ? [160, 671, 47.592, 42] : [922, 917, 45, 42], src: asset('knob-leviathan.webp'), class: SHADOW_4 },
  })

/** "Leviathan - Claro" (101:4). */
const desktop = () => [
  progress(false),
  tilt(
    { at: [130, 8, 1018.41, 970.945], size: [792.995, 679.28], transform: 'rotate(-152.17deg)', shape: SHADOW_6 },
    h('img', { alt: '', class: FILL, src: asset('brush-leviathan.webp') }),
  ),
  comicIntro(cover([530, 220, 229, 326])),
  chapterPanel(1212),
  scrollArrow({ cx: 960, y: 1010, src: asset('arrow-light-2.svg'), from: 'leviata' }),
]

/** "Leviathan Mobile - Claro" (223:169). */
const mobile = () => [
  img({ at: [-6, 135, 371, 516], src: asset('brush-leviathan.webp'), class: SHADOW_6 }),
  cover([106, 195, 147, 209]),
  comicMobileActions({ blurbY: 425, buttonsY: 520, title: 'Leviatã' }),
  progress(true),
  scrollArrow({ cx: 180, y: 732, src: asset('arrow-light-2.svg'), from: 'leviata' }),
]

/** Black stripes leaving the screen at the bottom left and top right. */
const edgesDesktop = () => [
  corner(
    'bottom-left',
    tilt(
      { at: [-156, 667, 503.863, 567.698], size: [151, 610.392], transform: 'rotate(-39.36deg)', shape: 'bg-black' },
      tex({ src: asset('tex-leviathan-stripe-a.webp'), opacity: 0.73 }),
    ),
  ),
  corner(
    'top-right',
    tilt(
      { at: [1635, -108, 447.237, 490.115], size: [151, 514.13], transform: 'rotate(-40.21deg)', shape: 'bg-black' },
      tex({ src: asset('tex-leviathan-stripe-b.webp'), opacity: 0.58 }),
    ),
  ),
]

const edgesMobile = () => [
  corner(
    'bottom-left',
    tilt(
      { at: [-106, 580, 343.69, 310.958], size: [46.026, 417.779], transform: 'rotate(-48.57deg)', shape: 'bg-black' },
      tex({ src: asset('tex-leviathan-stripe-b.webp'), opacity: 0.58 }),
    ),
  ),
  corner(
    'top-right',
    tilt(
      { at: [218.17, 7, 258.027, 235.355], size: [46.026, 303.526], transform: 'rotate(-48.57deg)', shape: 'bg-black' },
      tex({ src: asset('tex-leviathan-stripe-b.webp'), opacity: 0.58 }),
    ),
  ),
]

export const leviathanSection: SectionDef = {
  id: 'leviata',
  label: 'Leviatã',
  class: COMIC_COLORS,
  desktop,
  mobile,
  edges: { desktop: edgesDesktop, mobile: edgesMobile },
}
