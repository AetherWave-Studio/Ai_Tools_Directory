import React from 'react'
import { Link } from 'react-router-dom'
import { platformUrl } from '../lib/platform'
import OutboundLink from './OutboundLink'

/**
 * Footer (row 193, 2026-12-04): AetherWave brand, the platform's real app routes (UTM-tagged),
 * the hub's own sections, and the affiliate note.
 */
const CREATE: [string, string, string][] = [
  ['Music Studio', '/studio-pages/music-studio.html', 'music-studio'],
  ['Video Studio', '/studio-pages/video-studio.html', 'video-studio'],
  ['Image Studio', '/studio-pages/image-studio.html', 'image-studio'],
  ['VoxBot Chat', '/voxbot', 'voxbot'],
  ['Every app', '/apps', 'apps'],
]
const RESOURCES: [string, string, string][] = [
  ['Shop', '/shop', 'shop'],
  ['Pricing', '/pricing', 'pricing'],
  ['AI Music Report', '/ai-music-report', 'ai-music-report'],
  ['Tutorials', '/static/tutorials.html', 'tutorials'],
]

function Footer() {
  return (
    <footer className="aw-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <a href={platformUrl('/', 'footer', 'logo')} className="inline-flex items-center gap-2 mb-3" aria-label="AetherWave Studio">
              <img src="/brand/aetherwave-studio-landscape-logo.svg" alt="AetherWave Studio" width={124} height={40} className="h-10 w-auto" />
            </a>
            <p className="aw-footer-text mb-4">
              The AI tools directory from AetherWave Studio, the creative platform for music, video and images.
            </p>
            <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <a href="https://x.com/aetherwave_ai" target="_blank" rel="noopener noreferrer" className="aw-social" aria-label="Follow on X">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://discord.gg/BVRHUfZS" target="_blank" rel="noopener noreferrer" className="aw-social" aria-label="Join Discord">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z"/></svg>
              </a>
              <a href="https://facebook.com/AetherWaveStudio" target="_blank" rel="noopener noreferrer" className="aw-social" aria-label="Follow on Facebook">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://youtube.com/playlist?list=PLBd687cK8TsTH8ZgtxE5VerCpE24qoIw5" target="_blank" rel="noopener noreferrer" className="aw-social" aria-label="Watch on YouTube">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
            </div>
          </div>

          <div>
            <h4 className="aw-footer-head">Create on AetherWave</h4>
            <ul className="space-y-2.5">
              {CREATE.map(([label, path, id]) => (
                <li key={id}><a href={platformUrl(path, 'footer', id)} target="_blank" rel="noopener noreferrer" className="aw-footer-link">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="aw-footer-head">Resources</h4>
            <ul className="space-y-2.5">
              {RESOURCES.map(([label, path, id]) => (
                <li key={id}><a href={platformUrl(path, 'footer', id)} target="_blank" rel="noopener noreferrer" className="aw-footer-link">{label}</a></li>
              ))}
              <li className="aw-visit-wrap"><OutboundLink href="https://amzn.to/4cJpZYz" placement="footer" className="aw-footer-link">Our book on Amazon</OutboundLink></li>
              <li><a href={platformUrl('https://blog.aetherwavestudio.com', 'footer', 'blog')} target="_blank" rel="noopener noreferrer" className="aw-footer-link">Blog</a></li>
              <li><a href="mailto:support@aetherwavestudio.com" className="aw-footer-link">Contact support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="aw-footer-head">Directory</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="aw-footer-link">All AI tools</Link></li>
              <li><Link to="/?category=video" className="aw-footer-link">Video tools</Link></li>
              <li><Link to="/?category=design" className="aw-footer-link">Design tools</Link></li>
              <li><Link to="/?category=writing" className="aw-footer-link">Writing tools</Link></li>
              <li><Link to="/about" className="aw-footer-link">About</Link></li>
            </ul>
          </div>
        </div>

        <div className="aw-footer-bottom">
          <p>&copy; {new Date().getFullYear()} AetherWave Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={platformUrl('/static/terms.html', 'footer', 'terms')} target="_blank" rel="noopener noreferrer" className="aw-footer-link">Terms</a>
            <a href={platformUrl('/static/privacy.html', 'footer', 'privacy')} target="_blank" rel="noopener noreferrer" className="aw-footer-link">Privacy</a>
            <span>Affiliate and referral links are marked where they appear.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
