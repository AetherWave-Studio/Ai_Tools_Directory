// GitHub Pages serves files only, so a direct visit to /about (linked from the platform and the sitemap)
// returned 404 (row 193, checked 2026-12-04). After the build, give each client route its own copy of
// index.html so Pages answers 200 (/about -> /about/ -> about/index.html), and add 404.html so any
// other unknown path still loads the app. Run by build:prod after vite build.
import { copyFileSync, mkdirSync } from 'node:fs'

const ROUTES = ['about'] // keep in step with the <Route path> list in src/App.tsx
const dist = new URL('../dist/', import.meta.url)
for (const r of ROUTES) {
  mkdirSync(new URL(`${r}/`, dist), { recursive: true })
  copyFileSync(new URL('index.html', dist), new URL(`${r}/index.html`, dist))
}
copyFileSync(new URL('index.html', dist), new URL('404.html', dist))
console.log(`spa-routes: ${ROUTES.length} route copies + 404.html`)
