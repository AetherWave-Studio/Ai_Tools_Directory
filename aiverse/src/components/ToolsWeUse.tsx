import React from 'react'
import { MODELS_WE_USE, INFRASTRUCTURE_WE_USE, UsedTool } from '../data/toolsWeUse'
import OutboundLink from './OutboundLink'
import { PLATFORM_ORIGIN } from '../lib/platform'

/**
 * "What AetherWave runs on": the tools this company really uses, each with what we use it for and one
 * honest line on where it is weak (row 193, 2026-12-04). Data: src/data/toolsWeUse.ts.
 */
function UsedToolCard({ t }: { t: UsedTool }) {
  return (
    <article className="aw-used-card">
      <header className="aw-used-head">
        <h3 className="aw-used-name">{t.name}</h3>
        <span className="aw-used-maker">{t.maker}</span>
      </header>
      <p className="aw-used-line"><span className="aw-used-label">We use it for</span>{t.use}</p>
      <p className="aw-used-line aw-used-weak"><span className="aw-used-label">Where it is weak</span>{t.weak}</p>
      <footer className="aw-used-foot">
        <OutboundLink href={t.url} placement="tools-we-use" className="aw-used-link">Visit {t.name}</OutboundLink>
        {t.app && (
          <OutboundLink href={`${PLATFORM_ORIGIN}${t.app.route}`} placement="tools-we-use" content={t.app.id} className="aw-used-app">
            In AetherWave: {t.app.name}
          </OutboundLink>
        )}
      </footer>
    </article>
  )
}

function ToolsWeUse() {
  return (
    <section className="aw-section" aria-labelledby="aw-used-title">
      <div className="aw-section-head">
        <div>
          <p className="aw-eyebrow">Written from our own use</p>
          <h2 id="aw-used-title" className="aw-section-title">What AetherWave runs on</h2>
        </div>
      </div>
      <h3 className="aw-sub-title">Models</h3>
      <div className="aw-used-grid">
        {MODELS_WE_USE.map((t) => <UsedToolCard key={t.name} t={t} />)}
      </div>
      <h3 className="aw-sub-title">Infrastructure</h3>
      <div className="aw-used-grid">
        {INFRASTRUCTURE_WE_USE.map((t) => <UsedToolCard key={t.name} t={t} />)}
      </div>
    </section>
  )
}

export default ToolsWeUse
