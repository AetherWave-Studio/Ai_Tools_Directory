/**
 * "Made with AetherWave" pairings (row 193, 2026-12-04).
 *
 * A directory tool whose model a member can also use inside AetherWave gets a strip pointing at our app.
 * Only models in the live catalogue on 2026-12-04 are paired (static/data/pricing.json + the video model
 * list from the platform's own MCP list_video_models). A tool we do not offer (Midjourney, Udio...) gets
 * no strip. Match is on the start of the tool's name or on its link's host (never a substring of
 * either); first match wins.
 */
export interface Pairing {
  /** tested against the tool's NAME; anchored at the start so "ChatGPT vs. Bard" or "WebChatGPT" do not pair */
  name?: RegExp
  /** tested against the tool link's HOSTNAME only; anchored to the host so hirex.ai is not x.ai */
  host?: RegExp
  /** the model name as members see it inside AetherWave */
  model: string
  app: { id: string; name: string; route: string }
}

const MUSIC = { id: 'music-studio', name: 'Music Studio', route: '/studio-pages/music-studio.html' }
const VIDEO = { id: 'video-studio', name: 'Video Studio', route: '/studio-pages/video-studio.html' }
const IMAGE = { id: 'image-studio', name: 'Image Studio', route: '/studio-pages/image-studio.html' }

export const PAIRINGS: Pairing[] = [
  { name: /^suno\b/i, host: /(^|\.)suno\.(com|ai)$/i, model: 'Suno', app: MUSIC },
  { name: /^kling\b/i, host: /(^|\.)kling(ai)?\.com$|(^|\.)kling\.ai$/i, model: 'Kling', app: VIDEO },
  { name: /^(hailuo|minimax)\b/i, host: /(^|\.)hailuoai\.(video|com)$/i, model: 'Hailuo', app: VIDEO },
  { name: /^seedance\b/i, host: /(^|\.)seedance\.ai$/i, model: 'Seedance', app: VIDEO },
  { name: /^(google )?veo\b/i, model: 'VEO 3.1', app: VIDEO },
  { name: /^runway\b/i, host: /^(www\.|app\.)?runwayml\.com$|^(www\.)?runway\.com$/i, model: 'Runway Gen-4 Turbo', app: VIDEO },
  { name: /^wan\b/i, host: /(^|\.)wan\.video$/i, model: 'Wan', app: VIDEO },
  { name: /^(super)?grok\b/i, host: /^(grok\.com|(www\.|grok\.)?x\.ai)$/i, model: 'Grok Imagine', app: IMAGE },
  { name: /^seedream\b/i, model: 'Seedream', app: IMAGE },
  { name: /^(nano banana|gemini|google ai studio)\b/i, host: /^(gemini\.google\.com|ai\.google\.dev|aistudio\.google\.com)$/i, model: 'Nano Banana', app: IMAGE },
  { name: /^(chatgpt|dall[- ]?e( ?\d)?|gpt image)$/i, host: /^(chatgpt\.com|chat\.openai\.com)$/i, model: 'GPT Image', app: IMAGE },
  { name: /^flux\b/i, host: /(^|\.)(bfl\.ai|blackforestlabs\.ai)$/i, model: 'Flux', app: IMAGE },
  { name: /^qwen\b/i, host: /(^|\.)qwen\.ai$/i, model: 'Qwen Image', app: IMAGE },
]

function hostOf(link: string): string {
  try { return new URL(link).hostname } catch { return '' }
}

/**
 * The pairing for a directory tool, if a member can use that model inside AetherWave.
 * @param name the tool's name
 * @param link the tool's URL
 */
export function pairingFor(name: string, link = ''): Pairing | null {
  const host = hostOf(link)
  const n = name.trim()
  return PAIRINGS.find((p) => (p.name && p.name.test(n)) || (p.host && host && p.host.test(host))) ?? null
}
