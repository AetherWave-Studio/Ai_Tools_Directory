import React, { useEffect, useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Sidebar from './Sidebar'
import Footer from './Footer'
import { PLATFORM_ORIGIN, platformUrl, isPlatformLink } from '../lib/platform'

/**
 * Site shell (row 193, 2026-12-04): AetherWave look, always dark on the near-black base.
 * Header: the official landscape logo back to the platform, the hub's own links, and a clear
 * "Open AetherWave Studio" button. Under it, the affiliate disclosure every page carries.
 * Every platform link goes through platformUrl (UTM-tagged).
 */
const NAV: { label: string; href: string; external?: boolean; internal?: boolean; content: string }[] = [
  { label: 'Directory', href: '/', internal: true, content: 'directory' },
  { label: 'About', href: '/about', internal: true, content: 'about' },
  { label: 'Apps', href: `${PLATFORM_ORIGIN}/apps`, external: true, content: 'apps' },
  { label: 'Shop', href: `${PLATFORM_ORIGIN}/shop`, external: true, content: 'shop' },
  { label: 'AI Music Report', href: `${PLATFORM_ORIGIN}/ai-music-report`, external: true, content: 'ai-music-report' },
  { label: 'Blog', href: 'https://blog.aetherwavestudio.com', external: true, content: 'blog' },
  { label: 'Submit a tool', href: 'https://docs.google.com/forms/d/e/1FAIpQLSdnX3LsD5NU1_SMq79IRstx2XsZ-Dt76QlDi44R3OP98vDTwA/viewform?usp=header', external: true, content: 'submit' },
]

function navHref(item: (typeof NAV)[number]) {
  return isPlatformLink(item.href) ? platformUrl(item.href, 'header', item.content) : item.href
}

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // The AetherWave look is dark only: pin the class the Tailwind dark: variants read.
  useEffect(() => {
    document.documentElement.classList.add('dark')
    try { localStorage.setItem('theme', 'dark') } catch { /* private mode */ }
  }, [])

  return (
    <div className="aw-shell min-h-screen">
      <a href="#main-content" className="skip-link sr-only focus:not-sr-only">Skip to main content</a>

      <nav className="aw-header" aria-label="Main">
        <div className="aw-header-inner">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="aw-icon-btn md:hidden"
              aria-label={sidebarOpen ? 'Close categories' : 'Open categories'}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <a href={platformUrl('/', 'header', 'logo')} className="aw-logo-link" aria-label="AetherWave Studio home">
              <img src="/brand/aetherwave-studio-landscape-logo.svg" alt="AetherWave Studio" className="aw-logo" width={124} height={40} />
            </a>
            <Link to="/" className="aw-hub-name">AI Hub</Link>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => item.internal ? (
              <Link key={item.label} to={item.href} className="aw-nav-link">{item.label}</Link>
            ) : (
              <a key={item.label} href={navHref(item)} target="_blank" rel="noopener noreferrer" className="aw-nav-link">{item.label}</a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href={platformUrl('/', 'header', 'open-studio')} className="aw-btn aw-btn-primary aw-btn-sm">
              <span className="hidden sm:inline">Open AetherWave Studio</span>
              <span className="sm:hidden">Studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="aw-icon-btn lg:hidden" aria-label="Menu" aria-expanded={menuOpen}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 md:ml-64 flex flex-col min-h-[calc(100vh-4rem)] min-w-0">
          {/* Inside the content column: the fixed sidebar would cover its first 240 px at md and up */}
          <p className="aw-disclosure" role="note">
            Some links here are affiliate or referral links, each marked where it appears. If you sign up or buy through one we may earn a commission or credits, at no cost to you. As an Amazon Associate we earn from qualifying purchases. It never changes where a tool is listed.
          </p>
          <main id="main-content" className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60" onClick={() => setMenuOpen(false)}>
          <div className="aw-menu" onClick={(e) => e.stopPropagation()}>
            {NAV.map((item) => item.internal ? (
              <Link key={item.label} to={item.href} className="aw-menu-link" onClick={() => setMenuOpen(false)}>{item.label}</Link>
            ) : (
              <a key={item.label} href={navHref(item)} target="_blank" rel="noopener noreferrer" className="aw-menu-link" onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Layout
