// Snapshot the AetherWave platform's own app catalogue into the hub (row 193, opus-desk-2, 2026-12-04).
// Source of truth: https://aetherwavestudio.com/static/data/apps.json (the platform's grid nav reads it).
// Run: node scripts/sync-platform-apps.mjs   -> writes src/data/platformApps.json
// Only creation apps are listed; community, earn, shop, pricing and the 18+ gallery are left out on purpose.
import { writeFileSync } from 'node:fs'

const SRC = 'https://aetherwavestudio.com/static/data/apps.json'
const KEEP = new Set([
  'voxbot', 'quick-create',
  'music-studio', 'music-editing', 'master-audio', 'album-art', 'prompt-machine', 'make-it-live', 'music-daw',
  'video-studio', 'video-editing', 'lipsync', 'motion-transfer', 'storyboard-studio', 'project-studio',
  'image-studio', 'image-editing', 'style-match', 'graphic-novel', 'filter-gallery',
  'soul-forge', 'ugc-studio', 'brand-studio', 'ad-studio',
  'radio-network', 'get-on-the-radio', 'track-reels', 'highlight-reels', 'social-cast',
])
const GROUP = { Start: 'Start', Music: 'Music', Video: 'Video', Image: 'Image', Brand: 'Brand', Radio: 'Radio + Promote', Promote: 'Radio + Promote' }
const DASH = /[\u2013\u2014]/g

const res = await fetch(SRC)
if (!res.ok) throw new Error(`${SRC} -> ${res.status}`)
const data = await res.json()
const apps = data.apps
  .filter((a) => KEEP.has(a.id) && !a.hidden && !a.adminOnly)
  .map((a) => ({
    id: a.id,
    name: a.displayName,
    headline: (a.useCaseHeadline || '').replace(DASH, '-'),
    blurb: (a.blurb || '').replace(DASH, '-'),
    route: a.route,
    group: GROUP[a.tab] || a.tab,
    color: a.color || '#06b6d4',
    thumbnail: a.thumbnail ? new URL(a.thumbnail, 'https://aetherwavestudio.com').href : null,
  }))
const missing = [...KEEP].filter((id) => !apps.some((a) => a.id === id))
if (missing.length) console.warn('not in the platform catalogue (skipped):', missing.join(', '))
writeFileSync(new URL('../src/data/platformApps.json', import.meta.url),
  JSON.stringify({ source: SRC, catalogueUpdated: data.updated, snapshot: new Date().toISOString().slice(0, 10), apps }, null, 2) + '\n')
console.log(`wrote ${apps.length} apps`)
