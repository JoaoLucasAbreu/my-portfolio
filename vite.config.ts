import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/** Language routes: keep in sync with LANGS in src/i18n.ts */
const LANG_ROUTES = [
  { path: 'pt-br', locale: 'pt-BR' },
  { path: 'en', locale: 'en-US' },
  { path: 'es', locale: 'es-ES' },
  { path: 'jp', locale: 'ja-JP' },
]

/**
 * Writes dist/<lang>/index.html for every language, so /pt-br, /en, /es and /jp
 * load on any static host without a rewrite rule.
 */
function languageRoutes(): Plugin {
  let outDir = 'dist'
  return {
    name: 'language-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const { path, locale } of LANG_ROUTES) {
        mkdirSync(join(outDir, path), { recursive: true })
        writeFileSync(join(outDir, path, 'index.html'), html.replace(/<html lang="[^"]*"/, `<html lang="${locale}"`))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/: the Pages workflow sets BASE_PATH
  base: process.env.BASE_PATH || '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), languageRoutes()],
})
