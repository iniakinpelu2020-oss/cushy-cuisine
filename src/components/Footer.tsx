import { DISPLAY_PHONE, whatsappLink } from '../data'
import { WaIcon } from './Header'

const LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#friday', label: 'Pre-Order / Friday Drops' },
  { href: '#why', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__wordmark">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 40 32">
                <path d="M3 24h34" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M7 22a13 13 0 0 1 26 0" fill="currentColor" />
                <circle cx="20" cy="6" r="2.4" fill="currentColor" />
              </svg>
            </span>
            Cushy Cuisine
          </div>
          <p>Fresh Ife cooking, Friday batches and small chops — cooked to order in Ile-Ife, Osun State.</p>
          <div className="footer__contact">
            <a href="tel:+2349154106858">{DISPLAY_PHONE}</a>
            <a href={whatsappLink('Hello Cushy Cuisine!')} target="_blank" rel="noopener noreferrer">
              <WaIcon />
              WhatsApp us
            </a>
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <h3>Quick links</h3>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__visit">
          <h3>Kitchen hours</h3>
          <p>
            Monday – Saturday
            <br />
            9:00am – 8:00pm WAT
          </p>
          <p>
            Friday batch cooking
            <br />
            Orders close Thursday 6:00pm
          </p>
        </div>
      </div>

      <div className="container footer__base">
        <span>© {new Date().getFullYear()} Cushy Cuisine · Ile-Ife, Osun State, Nigeria</span>
        <span>Built for easy menu browsing &amp; WhatsApp ordering.</span>
      </div>
    </footer>
  )
}
