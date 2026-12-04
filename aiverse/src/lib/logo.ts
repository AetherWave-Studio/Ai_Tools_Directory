/**
 * Tool logos (row 193, 2026-12-04). The directory's logo URLs point at logo.clearbit.com, which no longer
 * resolves (every request failed with ERR_NAME_NOT_RESOLVED on 2026-12-04, so every card showed its
 * letter fallback and logged a console error). A Clearbit URL is swapped for the site's favicon from
 * Google's public favicon service; any other URL is kept.
 * @param logoUrl the stored logo URL, if any
 * @param link the tool's own URL, used for the domain when the logo URL has none
 * @returns a URL to load, or null for the letter fallback
 */
export function logoSrc(logoUrl?: string | null, link?: string | null): string | null {
  if (!logoUrl) return null
  try {
    const u = new URL(logoUrl)
    if (u.hostname !== 'logo.clearbit.com') return logoUrl
    const domain = u.pathname.replace(/^\//, '') || (link ? new URL(link).hostname : '')
    return domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128` : null
  } catch {
    return null
  }
}
