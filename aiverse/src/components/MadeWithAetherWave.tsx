import React from 'react'
import { pairingFor } from '../data/pairings'
import OutboundLink from './OutboundLink'
import { PLATFORM_ORIGIN } from '../lib/platform'

/**
 * The "made with AetherWave" strip under a directory tool that pairs with one of our apps (row 193).
 * Renders nothing for a tool we do not offer.
 */
function MadeWithAetherWave({ name, link }: { name: string; link?: string }) {
  const p = pairingFor(name, link)
  if (!p) return null
  return (
    <div className="aw-pairing">
      <img src="/brand/aetherwave-mark.svg" alt="" width={16} height={13} aria-hidden="true" />
      <span>
        Use {p.model} inside AetherWave:{' '}
        <OutboundLink href={`${PLATFORM_ORIGIN}${p.app.route}`} placement="pairing" content={p.app.id} className="aw-pairing-link">
          {p.app.name}
        </OutboundLink>
      </span>
    </div>
  )
}

export default MadeWithAetherWave
