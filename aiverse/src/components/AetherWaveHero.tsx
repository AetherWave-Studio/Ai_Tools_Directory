import React, { useState, useRef } from 'react'
import OutboundLink, { PaidLinkTag } from './OutboundLink'
import { linkKind } from '../utils/affiliateLinks'

/**
 * "Tools we recommend": Andrew's picks, in his order (row 193, 2026-12-04, rebranded).
 * Removed here, held for Andrew: the two model-access middlemen and the card that named a member.
 * Every card is a real link; a paid link carries its own "Affiliate link" / "Referral link" tag and
 * rel="sponsored nofollow" (OutboundLink). Order never depends on whether a link pays.
 */
const AetherWaveHero = () => {
  const [currentPage, setCurrentPage] = useState(0)
  const toolsPerPage = 8
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const featuredTools: { name: string; description: string; url: string; backgroundMedia: string | null }[] = [
    { name: "Claude", description: "Advanced AI for complex reasoning", url: "https://claude.ai", backgroundMedia: "/assets/claude-bg.mp4" },
    { name: "SUNO", description: "AI music & song generation", url: "https://suno.com/invite/@drewfroehlich", backgroundMedia: "/assets/suno-bg.mp4" },
    { name: "ElevenLabs", description: "AI voice synthesis & cloning", url: "https://try.elevenlabs.io/5nlkb0r3t02z", backgroundMedia: "/assets/elevenlabs-bg.mp4" },
    { name: "SuperGrok", description: "AI with visual reasoning", url: "https://grok.com", backgroundMedia: "/assets/supergrok-bg.mp4" },
    { name: "Adobe Photoshop", description: "Professional photo editing", url: "https://adobe.com/products/photoshop", backgroundMedia: "/assets/photoshop-bg.mp4" },
    { name: "Perplexity", description: "AI-powered search engine", url: "https://www.perplexity.ai", backgroundMedia: "/assets/perplexity-bg.mp4" },
    { name: "ChatLLM", description: "All LLMs in one platform", url: "https://chatllm.abacus.ai/RhLptmHbkJ", backgroundMedia: "/assets/chatllm-bg.mp4" },
    { name: "Openart", description: "AI art generator", url: "https://openart.ai", backgroundMedia: "/assets/openart-bg.mp4" },
    { name: "Seedance", description: "AI motion & animation", url: "https://seedance.ai", backgroundMedia: "/assets/seedance-bg.mp4" },
    { name: "ChatGPT", description: "Conversational AI assistant", url: "https://chat.openai.com", backgroundMedia: "/assets/chatgpt-bg.mp4" },
    { name: "Adobe Firefly", description: "Generative AI for creators", url: "https://firefly.adobe.com", backgroundMedia: "/assets/firefly-bg.mp4" },
    { name: "Leonardo", description: "AI art generation platform", url: "https://leonardo.ai", backgroundMedia: "/assets/leonardo-bg.mp4" },
    { name: "OpenAI", description: "ChatGPT & DALL-E platform", url: "https://openai.com", backgroundMedia: "/assets/openai-bg.mp4" },
    { name: "LemonSlice", description: "AI design assistant", url: "https://lemonslice.ai", backgroundMedia: "/assets/lemonslice-bg.mp4" },
    { name: "CapCut", description: "AI video editing", url: "https://capcut.com", backgroundMedia: "/assets/capcut-bg.mp4" },
    { name: "Pollo AI", description: "AI video & animation", url: "https://pollo.ai", backgroundMedia: "/assets/pollo-bg.mp4" },
    { name: "Gumroad", description: "Creator commerce platform", url: "https://gumroad.com", backgroundMedia: "/assets/gumroad-bg.mp4" },
    { name: "Google AI Studio", description: "Gemini API playground", url: "https://ai.google.dev", backgroundMedia: "/assets/googleai-bg.mp4" },
    { name: "Luma Pro", description: "AI video generation", url: "https://lumalabs.ai", backgroundMedia: "/assets/lumapro-bg.mp4" },
    { name: "Canva", description: "Graphic design & templates", url: "https://canva.com", backgroundMedia: "/assets/canva-bg.mp4" },
    { name: "Hailuo AI", description: "Cinematic AI video", url: "https://hailuoai.video", backgroundMedia: "/assets/hailou-bg.mp4" },
    { name: "Kling AI", description: "Text-to-video generation", url: "https://klingai.com", backgroundMedia: "/assets/klingai-bg.mp4" },
  ]

  const totalPages = Math.ceil(featuredTools.length / toolsPerPage)
  const currentTools = featuredTools.slice(currentPage * toolsPerPage, currentPage * toolsPerPage + toolsPerPage)
  const go = (n: number) => setCurrentPage(Math.max(0, Math.min(totalPages - 1, n)))

  return (
    <section className="aw-section" aria-labelledby="aw-rec-title">
      <div className="aw-section-head">
        <div>
          <p className="aw-eyebrow">Picked by the AetherWave team</p>
          <h2 id="aw-rec-title" className="aw-section-title">Tools we recommend</h2>
        </div>
        <p className="aw-page-count">Page {currentPage + 1} of {totalPages}</p>
      </div>

      <div
        className="touch-pan-y"
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
        onTouchMove={(e) => { touchEndX.current = e.touches[0].clientX }}
        onTouchEnd={() => {
          const diff = touchStartX.current - touchEndX.current
          if (Math.abs(diff) > 50) go(currentPage + (diff > 0 ? 1 : -1))
        }}
      >
        <div className="aw-rec-grid">
          {currentTools.map((tool) => (
            <div key={tool.name} className="aw-rec-item">
              <OutboundLink href={tool.url} placement="recommend" className="aw-rec-card" showTag={false} ariaLabel={`${tool.name}: ${tool.description}`}>
                {tool.backgroundMedia && (
                  <video key={tool.backgroundMedia} autoPlay loop muted playsInline preload="metadata" className="aw-rec-media" aria-hidden="true">
                    <source src={tool.backgroundMedia} type="video/mp4" />
                  </video>
                )}
                <span className="aw-rec-shade" aria-hidden="true" />
                <span className="aw-rec-text">
                  <span className="aw-rec-name">{tool.name}</span>
                  <span className="aw-rec-desc">{tool.description}</span>
                </span>
              </OutboundLink>
              <RecTag url={tool.url} />
            </div>
          ))}
        </div>
      </div>

      <div className="aw-dots">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button key={i} type="button" onClick={() => go(i)} className={`aw-dot ${i === currentPage ? 'is-on' : ''}`} aria-label={`Go to page ${i + 1}`} aria-current={i === currentPage} />
        ))}
      </div>
    </section>
  )
}

/** The disclosure tag under a recommended card, when its link pays us. */
function RecTag({ url }: { url: string }) {
  const kind = linkKind(url)
  return kind ? <PaidLinkTag kind={kind} /> : null
}

export default AetherWaveHero
