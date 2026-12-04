import React, { useMemo, useState } from 'react'
import data from '../data/platformApps.json'
import OutboundLink from './OutboundLink'
import { PLATFORM_ORIGIN } from '../lib/platform'

/**
 * AetherWave Studio's own apps as first-class entries (row 193, 2026-12-04).
 * Source: src/data/platformApps.json, a snapshot of the platform's own catalogue
 * (scripts/sync-platform-apps.mjs). Each card links to the app's real page, UTM-tagged.
 */
interface PlatformApp {
  id: string
  name: string
  headline: string
  blurb: string
  route: string
  group: string
  color: string
  thumbnail: string | null
}

const APPS = (data as { apps: PlatformApp[] }).apps
const GROUPS = ['All', ...Array.from(new Set(APPS.map((a) => a.group)))]

/**
 * @param props.category optional directory category; when set, only apps of the matching group show
 *        (music, video, image), so a category page leads with our own app for that medium
 */
function PlatformApps({ category }: { category?: string | null }) {
  const forCategory = useMemo(() => {
    if (!category) return null
    // whole words of the slug only: "art" must not match "artificial-intelligence"
    const words = new Set(category.toLowerCase().split(/[^a-z]+/))
    const has = (...w: string[]) => w.some((x) => words.has(x))
    if (has('music', 'audio', 'voice', 'sound')) return 'Music'
    if (has('video', 'videos', 'animation')) return 'Video'
    if (has('image', 'images', 'design', 'art', 'photo', 'photos')) return 'Image'
    return null
  }, [category])
  const [group, setGroup] = useState('All')
  const shown = APPS.filter((a) => (forCategory ? a.group === forCategory : group === 'All' || a.group === group))
  // a category page with no matching medium (writing, chatbots...) shows no app section at all
  if (category && (!forCategory || shown.length === 0)) return null

  return (
    <section className="aw-section" aria-labelledby="aw-apps-title">
      <div className="aw-section-head">
        <div>
          <p className="aw-eyebrow">From AetherWave Studio, the platform behind this directory</p>
          <h2 id="aw-apps-title" className="aw-section-title">
            {forCategory ? `Our own ${forCategory.toLowerCase()} apps` : 'AetherWave apps'}
          </h2>
        </div>
        <OutboundLink href={`${PLATFORM_ORIGIN}/apps`} placement="apps" content="all-apps" className="aw-btn aw-btn-ghost">
          Every app
        </OutboundLink>
      </div>

      {!forCategory && (
        <div className="aw-chips" role="tablist" aria-label="App groups">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={group === g}
              className={`aw-chip ${group === g ? 'is-on' : ''}`}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      <div className="aw-app-grid">
        {shown.map((a) => (
          <OutboundLink
            key={a.id}
            href={`${PLATFORM_ORIGIN}${a.route}`}
            placement="apps"
            content={a.id}
            className="aw-app-card"
            ariaLabel={`${a.name}: ${a.headline}. Opens AetherWave Studio`}
          >
            {a.thumbnail && <img src={a.thumbnail} alt="" loading="lazy" className="aw-app-thumb" />}
            <span className="aw-app-body">
              <span className="aw-app-group" style={{ color: a.color }}>{a.group}</span>
              <span className="aw-app-name">{a.name}</span>
              <span className="aw-app-blurb">{a.blurb}</span>
            </span>
          </OutboundLink>
        ))}
      </div>
    </section>
  )
}

export default PlatformApps
