import Cloche3D from './Cloche3D'
import { WaIcon } from './Header'
import { whatsappLink } from '../data'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">
            <span className="dot" aria-hidden="true" />
            Ile-Ife, Osun State · cooking today
          </span>
          <h1 className="hero__title">
            Warm Ife cooking,
            <br />
            <span className="mark">plated for you.</span>
          </h1>
          <p className="hero__lead">
            Smoky jollof, native rice, small chops and proper home-style sides — cooked fresh in Ife and sent
            straight to your door. Browse the menu, build your order in seconds, and pre-order the Friday drops
            before the batch closes.
          </p>

          <div className="hero__cta">
            <a
              className="btn btn--wa"
              href={whatsappLink('Hello Cushy Cuisine! I would like to place an order.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon />
              Order on WhatsApp
            </a>
            <a className="btn btn--ghost" href="#menu">
              Browse the menu
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <strong>Same-day</strong>
              <span>Ife delivery &amp; pickup</span>
            </div>
            <div>
              <strong>Friday drops</strong>
              <span>Pre-order by Thursday</span>
            </div>
            <div>
              <strong>+234 915 410 6858</strong>
              <span>Call or chat anytime</span>
            </div>
          </div>
        </div>

        <div className="hero__stage-wrap">
          <div className="stage">
            <Cloche3D />
            <span className="stage__chip stage__chip--top">Fresh from the pot</span>
            <span className="stage__chip stage__chip--bottom">Made in Ile-Ife</span>
            <span className="stage__caption">Drag right to open • Drag left to close</span>
          </div>
        </div>
      </div>
    </section>
  )
}
