import { useEffect, useState } from 'react'
import { whatsappLink } from '../data'

const LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#friday', label: 'Pre-Order / Friday Drops' },
  { href: '#why', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [open])

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="topbar__inner container">
        <a className="brand" href="#top" aria-label="Cushy Cuisine home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 40 32">
              <path d="M3 24h34" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M7 22a13 13 0 0 1 26 0" fill="currentColor" />
              <circle cx="20" cy="6" r="2.4" fill="currentColor" />
            </svg>
          </span>
          <span className="brand__text">
            <strong>Cushy Cuisine</strong>
            <em>Ile-Ife, Osun</em>
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          <a
            className="btn btn--wa btn--sm topbar__wa"
            href={whatsappLink('Hello Cushy Cuisine! I would like to order.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WaIcon />
            <span>Order on WhatsApp</span>
          </a>
          <button
            className="topbar__burger"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`burger${open ? ' is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobilenav${open ? ' is-open' : ''}`}>
        <div className="mobilenav__inner container">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
          <a
            className="btn btn--wa mobilenav__wa"
            href={whatsappLink('Hello Cushy Cuisine! I would like to order.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <WaIcon />
            Chat +234 915 410 6858
          </a>
        </div>
      </div>
    </header>
  )
}

export function WaIcon() {
  return (
    <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.6 2 2.2 6.39 2.2 11.82c0 1.73.45 3.42 1.32 4.91L2 22l5.4-1.41a9.9 9.9 0 0 0 4.63 1.18h.01c5.43 0 9.84-4.39 9.84-9.82C21.88 6.39 17.47 2 12.04 2Zm0 17.94c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.1 8.1 0 0 1-1.25-4.26c0-4.49 3.66-8.14 8.16-8.14 4.49 0 8.14 3.65 8.14 8.14 0 4.5-3.65 8.12-8.06 8.12Zm4.47-6.1c-.24-.12-1.45-.71-1.67-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.2-.72-.65-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
      />
    </svg>
  )
}
