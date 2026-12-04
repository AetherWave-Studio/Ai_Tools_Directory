import React from 'react'
import { getAffiliateLink, linkKind, trackOutboundClick, LinkKind } from '../utils/affiliateLinks'
import { isPlatformLink, platformUrl } from '../lib/platform'

/**
 * One outbound link, done the same way everywhere (row 193, 2026-12-04):
 * - a platform link gets UTM tags (platformUrl) and plain rel;
 * - a tool link becomes its affiliate / referral URL when we hold one, gets rel="sponsored nofollow",
 *   and shows its own disclosure tag next to it, visible before the click (ElevenLabs' terms ask for
 *   exactly that; a footer line does not count);
 * - every click is tracked as a GA4 tool_click.
 * It is a real anchor, so search engines read the rel and keyboard users can reach it.
 */
interface OutboundLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  /** utm_medium for platform links */
  placement?: string
  /** utm_content for platform links */
  content?: string
  /** show the "Affiliate link" / "Referral link" tag after the anchor (default true) */
  showTag?: boolean
  title?: string
  ariaLabel?: string
}

/** The disclosure tag shown beside a paid link. */
export function PaidLinkTag({ kind }: { kind: LinkKind }) {
  return (
    <span
      className="aw-paid-tag"
      title={kind === 'affiliate'
        ? 'We may earn a commission if you sign up. It never changes where a tool is listed.'
        : 'We may get credits or a bonus if you sign up. It never changes where a tool is listed.'}
    >
      {kind === 'affiliate' ? 'Affiliate link' : 'Referral link'}
    </span>
  )
}

function OutboundLink({ href, children, className, placement = 'link', content, showTag = true, title, ariaLabel }: OutboundLinkProps) {
  const platform = isPlatformLink(href)
  const kind = platform ? null : linkKind(href)
  const finalHref = platform ? platformUrl(href, placement, content) : getAffiliateLink(href)
  const rel = kind ? 'sponsored nofollow noopener noreferrer' : 'noopener noreferrer'
  return (
    <>
      <a
        href={finalHref}
        target="_blank"
        rel={rel}
        className={className}
        title={title}
        aria-label={ariaLabel}
        onClick={() => trackOutboundClick(finalHref, kind)}
      >
        {children}
      </a>
      {kind && showTag && <PaidLinkTag kind={kind} />}
    </>
  )
}

export default OutboundLink
