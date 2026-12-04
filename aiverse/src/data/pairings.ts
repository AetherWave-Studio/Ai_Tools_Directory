/**
 * "Made with AetherWave" pairings (row 193, 2026-12-04).
 *
 * A directory tool whose model a member can also use inside AetherWave gets a strip pointing at our app.
 * Only models in the live catalogue on 2026-12-04 are paired (static/data/pricing.json + the video model
 * list from the platform's own MCP list_video_models). A tool we do not offer (Midjourney, Udio...) gets
 * no strip. Match is on the tool's name or link; first match wins.
 */
export interface Pairing {
  match: RegExp
  /** the model name as members see it inside AetherWave */
  model: string
  app: { id: string; name: string; route: string }
}

const MUSIC = { id: 'music-studio', name: 'Music Studio', route: '/studio-pages/music-studio.html' }
const VIDEO = { id: 'video-studio', name: 'Video Studio', route: '/studio-pages/video-studio.html' }
const IMAGE = { id: 'image-studio', name: 'Image Studio', route: '/studio-pages/image-studio.html' }
const LIPSYNC = { id: 'lipsync', name: 'Lipsync Studio', route: '/studio-pages/lipsync-studio.html' }

export const PAIRINGS: Pairing[] = [
  { match: /\bsuno\b/i, model: 'Suno', app: MUSIC },
  { match: /\bkling\b/i, model: 'Kling', app: VIDEO },
  { match: /\bhailuo\b|minimax/i, model: 'Hailuo', app: VIDEO },
  { match: /\bseedance\b/i, model: 'Seedance', app: VIDEO },
  { match: /\bveo\b/i, model: 'VEO 3.1', app: VIDEO },
  { match: /\brunway\b/i, model: 'Runway Gen-4 Turbo', app: VIDEO },
  { match: /\bwan\b|wan\.video/i, model: 'Wan', app: VIDEO },
  { match: /\bgrok\b|x\.ai/i, model: 'Grok Imagine', app: IMAGE },
  { match: /\bseedream\b/i, model: 'Seedream', app: IMAGE },
  { match: /nano banana|gemini|ai\.google\.dev|google ai studio/i, model: 'Nano Banana', app: IMAGE },
  { match: /chatgpt|\bopenai\b|dall[- ]?e|gpt image/i, model: 'GPT Image', app: IMAGE },
  { match: /\bflux\b|black ?forest/i, model: 'Flux', app: IMAGE },
  { match: /\bqwen\b/i, model: 'Qwen Image', app: IMAGE },
  { match: /lip ?sync|talking avatar/i, model: 'Kling Avatar', app: LIPSYNC },
]

/**
 * The pairing for a directory tool, if a member can use that model inside AetherWave.
 * @param name the tool's name
 * @param link the tool's URL
 */
export function pairingFor(name: string, link = ''): Pairing | null {
  const hay = `${name} ${link}`
  return PAIRINGS.find((p) => p.match.test(hay)) ?? null
}
