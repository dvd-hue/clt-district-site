import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

/** The site's HTML pages, each with its entry point in src/scripts. */
const PAGES = ['index', 'limbuscompany', 'leviathan', 'distortiondetective']

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: Object.fromEntries(
        PAGES.map((page) => [page, fileURLToPath(new URL(`./${page}.html`, import.meta.url))]),
      ),
    },
  },
})
