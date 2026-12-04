/**
 * Affiliate Link Management Utility
 *
 * Handles converting regular tool links to affiliate links and
 * tracks clicks via Google Analytics 4 custom events.
 */

declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

/** 'affiliate' pays cash commission; 'referral' pays us credits or a bonus. Both are disclosed next to the link. */
export type LinkKind = 'affiliate' | 'referral'

interface AffiliateConfig {
  pattern: string | RegExp;
  convertToAffiliate: (originalUrl: string) => string;
  network?: string;
  kind: LinkKind;
}

// Configure your affiliate links here
const affiliateConfigs: AffiliateConfig[] = [
  // Active affiliate partnerships
  {
    pattern: /elevenlabs\.io/i,
    network: 'partnerstack',
    kind: 'affiliate',
    convertToAffiliate: () => `https://try.elevenlabs.io/5nlkb0r3t02z`
  },
  {
    pattern: /pollo\.ai/i,
    network: 'direct',
    kind: 'affiliate',
    convertToAffiliate: () => `https://pollo.ai?ref=ndk1mgu`
  },
  {
    pattern: /synthesia\.io/i,
    network: 'rewardful',
    kind: 'affiliate',
    convertToAffiliate: () => `https://www.synthesia.io/?via=andrew-froehlich`
  },
  {
    pattern: /abacus\.ai|chatllm\.abacus/i,
    network: 'referral',
    kind: 'affiliate',
    convertToAffiliate: () => `https://chatllm.abacus.ai/RhLptmHbkJ`
  },
  {
    // Our book on Amazon: amzn.to/4cJpZYz resolves with tag=aetherwavestu-20 (Associates), checked 2026-12-04
    pattern: /(^|\/\/)amzn\.to\//i,
    network: 'amazon-associates',
    kind: 'affiliate',
    convertToAffiliate: (url) => url
  },
  {
    // Suno's invite pays credits, not cash (row 193 research, 2026-12-04)
    pattern: /(^|\/\/)(www\.)?suno\.(com|ai)/i,
    network: 'direct',
    kind: 'referral',
    convertToAffiliate: () => `https://suno.com/invite/@drewfroehlich`
  },

  // Future affiliate slots: uncomment and add your IDs when approved
  // {
  //   pattern: /canva\.com/i,
  //   network: 'impact',
  //   convertToAffiliate: () => `https://partner.canva.com/c/YOUR_ID/YOUR_OFFER`
  // },
  // {
  //   pattern: /adobe\.com/i,
  //   network: 'adobe-affiliate',
  //   convertToAffiliate: (url) => `https://www.adobe.com/?sdid=YOUR_ID&mv=affiliate`
  // },
  // {
  //   pattern: /jasper\.ai/i,
  //   network: 'partnerstack',
  //   convertToAffiliate: () => `https://jasper.ai?fpr=YOUR_PARTNER_ID`
  // },
  // {
  //   pattern: /grammarly\.com/i,
  //   network: 'impact',
  //   convertToAffiliate: () => `https://www.grammarly.com/?affiliateNetwork=impact&affiliateID=YOUR_ID`
  // },
  // {
  //   pattern: /notion\.so/i,
  //   network: 'direct',
  //   convertToAffiliate: () => `https://affiliate.notion.so/YOUR_ID`
  // },
  // {
  //   pattern: /leonardo\.ai/i,
  //   network: 'direct',
  //   convertToAffiliate: () => `https://leonardo.ai/?ref=YOUR_ID`
  // },
  // {
  //   pattern: /capcut\.com/i,
  //   network: 'direct',
  //   convertToAffiliate: (url) => url
  // },
  // {
  //   pattern: /gumroad\.com/i,
  //   network: 'direct',
  //   convertToAffiliate: (url) => url
  // },
]

/**
 * Converts a tool link to its affiliate version if configured
 */
/**
 * Tool sites that moved (row 193, checked in a real browser 2026-12-04). The directory rows live in the
 * database, which this site cannot write, so a known move is fixed here, before any affiliate swap.
 */
const MOVED: [RegExp, string][] = [
  [/^https?:\/\/(grok\.)?x\.ai\/?$/i, 'https://grok.com'], // x.ai and grok.x.ai now land on spacexsi.com
]

/** The tool's current URL when it moved, else the URL as given. */
export function currentLink(link: string): string {
  for (const [re, to] of MOVED) if (re.test(link)) return to
  return link
}

export function getAffiliateLink(originalLink: string): string {
  originalLink = currentLink(originalLink)
  for (const config of affiliateConfigs) {
    const matches = typeof config.pattern === 'string'
      ? originalLink.includes(config.pattern)
      : config.pattern.test(originalLink)

    if (matches) {
      try {
        return config.convertToAffiliate(originalLink)
      } catch (error) {
        console.error('Error converting to affiliate link:', error)
        return originalLink
      }
    }
  }
  return originalLink
}

function findConfig(link: string): AffiliateConfig | undefined {
  return affiliateConfigs.find(config => typeof config.pattern === 'string'
    ? link.includes(config.pattern)
    : config.pattern.test(link))
}

/**
 * The kind of paid link a tool URL becomes, or null when we earn nothing from it.
 * @param link the tool's own URL (or an affiliate URL already)
 */
export function linkKind(link: string): LinkKind | null {
  return findConfig(link)?.kind ?? null
}

/**
 * Track a click on any outbound link (used by OutboundLink; opening is left to the anchor).
 * @param href the URL actually opened
 * @param kind the paid-link kind, or null
 */
export function trackOutboundClick(href: string, kind: LinkKind | null): void {
  trackClick(href, kind !== null)
}

/**
 * Check if a link has an affiliate conversion configured
 */
export function isAffiliateLink(link: string): boolean {
  return affiliateConfigs.some(config => {
    return typeof config.pattern === 'string'
      ? link.includes(config.pattern)
      : config.pattern.test(link)
  })
}

/**
 * Track a click event via GA4
 */
function trackClick(toolLink: string, isAffiliate: boolean) {
  if (typeof window.gtag === 'function') {
    try {
      const domain = new URL(toolLink).hostname
      window.gtag('event', 'tool_click', {
        tool_domain: domain,
        is_affiliate: isAffiliate,
        link_url: toolLink,
      })
    } catch {
      // URL parsing failed, skip tracking
    }
  }
}

/**
 * Opens a tool link (with affiliate conversion if configured) and tracks the click
 */
export function openToolLink(link: string): void {
  const isAffiliate = isAffiliateLink(link)
  const affiliateLink = getAffiliateLink(link)
  trackClick(affiliateLink, isAffiliate)
  window.open(affiliateLink, '_blank', 'noopener,noreferrer')
}
