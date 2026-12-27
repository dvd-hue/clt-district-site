import '@fontsource/inter/300-italic.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/700.css'
import '@fontsource/inria-sans/700.css'
import '../styles/main.css'
import { createBackgrounds } from './components/backgrounds'
import { createNavbar } from './components/navbar'
import { createSection, placeSection, type SectionDef } from './components/section'
import type { SectionId } from './content'
import { append, h } from './dom'
import { ALL_SECTIONS, getCurrentSection, onSectionChange, startNavigation } from './navigation'
import { detectiveSection } from './sections/detective'
import { faqSection } from './sections/faq'
import { homeSection } from './sections/home'
import { leviathanSection } from './sections/leviathan'
import { limbusSection } from './sections/limbus'
import { teamSection } from './sections/team'

const SECTION_DEFS: Record<SectionId, SectionDef> = {
  inicio: homeSection,
  'limbus-company': limbusSection,
  leviata: leviathanSection,
  'detetive-da-distorcao': detectiveSection,
  faq: faqSection,
  equipe: teamSection,
}

/**
 * Builds a page of the site into its #root: the navbar, the backgrounds and
 * the given sections, one on screen at a time.
 */
export function renderPage(sections: readonly SectionId[]) {
  startNavigation(sections)

  const elements = sections.map((id) => ({ id, el: createSection(SECTION_DEFS[id]) }))

  // Sections before the current one wait above it, the ones after it below,
  // so a swap slides in the direction of travel (see .section in main.css).
  const place = () => {
    const current = ALL_SECTIONS.indexOf(getCurrentSection())
    for (const { id, el } of elements) {
      const i = ALL_SECTIONS.indexOf(id)
      placeSection(el, i === current ? 'current' : i < current ? 'above' : 'below')
    }
  }
  place()
  onSectionChange(place)

  append(
    document.getElementById('root')!,
    createBackgrounds(),
    createNavbar(),
    h(
      'main',
      null,
      elements.map((s) => s.el),
    ),
  )
}
