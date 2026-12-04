/**
 * Links back to the AetherWave Studio platform (row 193, 2026-12-04).
 *
 * Every link from the hub to aetherwavestudio.com goes through platformUrl so it carries
 * utm_source=ai-hub and a placement, and the platform's GA4 can see what the hub sends.
 */

export const PLATFORM_ORIGIN = 'https://aetherwavestudio.com'

/**
 * Builds a UTM-tagged platform URL.
 * @param path a platform path ("/pricing", "/studio-pages/music-studio.html") or a full platform URL
 * @param placement where on the hub the link sits (utm_medium), e.g. "header", "apps", "pairing"
 * @param content optional finer label (utm_content), e.g. the app id
 * @returns the absolute URL with utm_source / utm_medium / utm_campaign (and utm_content) set;
 *          utm values already on the path are replaced, other query params are kept
 */
export function platformUrl(path: string, placement: string, content?: string): string {
  const url = new URL(path, PLATFORM_ORIGIN)
  url.searchParams.set('utm_source', 'ai-hub')
  url.searchParams.set('utm_medium', placement)
  url.searchParams.set('utm_campaign', 'ai_hub')
  if (content) url.searchParams.set('utm_content', content)
  else url.searchParams.delete('utm_content')
  return url.toString()
}

/** True for a link that points at the platform (any aetherwavestudio.com host except this hub). */
export function isPlatformLink(href: string): boolean {
  try {
    const host = new URL(href).hostname
    return (host === 'aetherwavestudio.com' || host.endsWith('.aetherwavestudio.com')) && host !== 'ai-hub.aetherwavestudio.com'
  } catch {
    return false
  }
}
