// Site copy. Texts marked "placeholder" are the Lorem ipsum from the mockup.

export const SECTIONS = [
  { id: 'inicio', label: 'Início' },
  { id: 'limbus-company', label: 'LIMBUS COMPANY' },
  { id: 'leviata', label: 'LEVIATÃ' },
  { id: 'detetive-da-distorcao', label: 'DETETIVE DA DISTORÇÃO' },
  { id: 'faq', label: 'FAQ' },
  { id: 'equipe', label: 'EQUIPE' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

/** Links shown in the navbar and the mobile menu (everything but the home section). */
export const NAV_LINKS = SECTIONS.slice(1)

/**
 * Each work also has a page of its own, like the team's site
 * (i-ribas/clt-district-website): the home page (index.html) keeps every
 * section, and these pages show just that work's section. See the entry
 * points in src/scripts and vite.config.ts.
 */
export const WORK_PAGES: Partial<Record<SectionId, string>> = {
  'limbus-company': 'limbuscompany.html',
  leviata: 'leviathan.html',
  'detetive-da-distorcao': 'distortiondetective.html',
}

// TODO: replace with the team's real profile links.
export const SOCIAL_LINKS = {
  discord: '#',
  steam: '#',
  github: '#',
}

export const PLACEHOLDER_BLURB =
  '”Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”'

export const LIMBUS_UPDATE = {
  title: 'Atualização 5.0.1',
  groups: [
    {
      heading: 'HISTÓRIA',
      items: [
        'Primeira parte do Canto 5 traduzida;',
        'Segunda parte do Canto 5 traduzida;',
        'Terceira parte do Canto 5 traduzida.',
      ],
    },
    {
      heading: 'IDENTIDADES',
      items: [
        'Kit e história da Capitã Ishmael traduzidos;',
        'Kit e história do Heathcliff Queequeg traduzidos;',
        'Kit e história do Yi Sang Starbuck traduzidos;',
        'Uns gato pingado tb.',
      ],
    },
    {
      heading: 'GERAL',
      items: ['Correção de uns treco alí;', 'Ajuste de uns negócio aqui;', 'E mais!'],
    },
  ],
}

/** Chapters translated so far, newest first. Titles after chapter 10 are placeholders. */
const KNOWN_CHAPTERS: Record<number, string> = {
  16: 'Enkephalin',
  15: 'Olhares',
  14: 'Livros',
  13: 'Holy',
  12: 'Shit',
  11: 'Is that the',
  10: 'RED MIST?',
}

export const COMIC_PROGRESS = { translated: 16, total: 33 }

export const CHAPTERS = Array.from({ length: COMIC_PROGRESS.translated }, (_, i) => {
  const n = COMIC_PROGRESS.translated - i
  return { n, title: KNOWN_CHAPTERS[n] ?? `Capítulo ${n}` }
})

export const COMIC_NOTE = {
  title: 'IMPORTANTE',
  lines: [
    'A partir do capítulo X, o quadrinho se torna',
    'puramente uma novel devido a blablablablabla.',
    'Que esteja avisado, viu.',
  ],
}

export const FAQ = [
  { q: 'Como faço para baixar a tradução?', a: PLACEHOLDER_BLURB },
  { q: 'Minha tradução não funciona no Canto (N)', a: PLACEHOLDER_BLURB },
  { q: 'Achei erros na tradução, como ajudo a corrigir?', a: PLACEHOLDER_BLURB },
  { q: 'Qual seu Canto favorito?', a: PLACEHOLDER_BLURB },
  { q: 'No celular também dá?', a: PLACEHOLDER_BLURB },
  { q: 'O Translation Manager não funciona!', a: PLACEHOLDER_BLURB },
  { q: 'Danteh, como eu passo da Kromer, Danteh?', a: PLACEHOLDER_BLURB },
  { q: 'Onde acho a tradução de Lobotomy?', a: PLACEHOLDER_BLURB },
]

export type Member = {
  handle: string
  nickname?: string
  role: 'GERENTE' | 'MEMBRO'
  description?: string
  avatar?: 'taytots'
}

const managers: Member[] = [
  { handle: 'unrealisticnoah', role: 'GERENTE' },
  { handle: 'saltyflakes', nickname: 'MagoCLTMango', role: 'GERENTE' },
  { handle: 'kazimierz.swverr', nickname: 'mesmer', role: 'GERENTE' },
  { handle: 'renlei.', nickname: 'Lu Bu', role: 'GERENTE' },
  {
    handle: 'taytots',
    role: 'GERENTE',
    avatar: 'taytots',
    description: 'Responsável pela supervisão e tradução das Identidades, Cantos e Eventos de Limbus Company',
  },
  { handle: 'millekoi', role: 'GERENTE' },
  { handle: 'xorunpinguento', nickname: 'eike', role: 'GERENTE' },
]

const members: Member[] = [
  ['_ctms', 'jojo'],
  ['abracadabra_poha', 'nem'],
  ['beowulfdmc', 'noir'],
  ['coffeasack'],
  ['dezerd'],
  ['elkyones'],
  ['existencianal'],
  ['graveler28'],
  ['heep_brookstone', 'sancho'],
  ['laticinea', 'masamoto'],
  ['Lushva'],
  ['makiziww'],
  ['miyoJo'],
  ['sei_kijin', 'Vitrola'],
  ['seis_e_onibus', 'LuaN'],
  ['starberrymilk'],
  ['unlikebishop'],
  ['vantheozzy'],
  ['zeroman'],
].map(([handle, nickname]) => ({ handle, nickname, role: 'MEMBRO' as const }))

export const TEAM: Member[] = [...managers, ...members]

/** The member whose card is open when the page loads (as in the mockup). */
export const DEFAULT_MEMBER = TEAM.findIndex((m) => m.handle === 'taytots')

export const TRADEMARK_NOTICE =
  '”Limbus Company”, ”Leviathan” e ”Distortion Detective” são uma marca registrada de Project Moon Co., Ltd.'
