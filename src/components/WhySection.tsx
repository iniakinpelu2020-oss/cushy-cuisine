import { DISPLAY_PHONE, whatsappLink } from '../data'
import { WaIcon } from './Header'

const REASONS = [
  {
    title: 'Cooked fresh, never held over',
    body: 'Every plate is cooked the same day it goes out — pots go on in the morning, not the night before. Nothing sits under a lamp waiting for an order.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 16h20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M8 16a8 8 0 0 1 16 0" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M16 5v2M11 6.5l1 1.8M21 6.5l-1 1.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M4 22h24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Ife delivery &amp; pickup, coordinated',
    body: 'Within Ile-Ife we arrange delivery directly with you — campus, town or office. Prefer to collect? We give you a pickup point and a ready time.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M16 28s9-8.2 9-14a9 9 0 0 0-18 0c0 5.8 9 14 9 14Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="13.5" r="3.4" fill="none" stroke="currentColor" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    title: 'Direct WhatsApp updates',
    body: 'Your order lives in one chat: confirmation, cooking progress, rider details and Friday drop reminders. No forms, no waiting on hold.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M6 8.5h20v13H14l-5 4v-4H6Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M11 14h10M11 17.5h6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function WhySection() {
  return (
    <section className="section why" id="why">
      <span id="about" className="anchor" aria-hidden="true" />
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="eyebrow">
              <span className="dot" aria-hidden="true" />
              Why order from Cushy Cuisine
            </span>
            <h2 className="section__title">A small Ife kitchen with a big pot energy.</h2>
          </div>
          <p className="section__lead">
            We cook for students, families and offices around Ile-Ife — the kind of food that tastes like
            somebody&rsquo;s mum is in the kitchen, because somebody&rsquo;s mum&rsquo;s recipes are.
          </p>
        </div>

        <div className="reasons">
          {REASONS.map((reason, index) => (
            <article className="reason reveal" key={reason.title} style={{ transitionDelay: `${index * 80}ms` }}>
              <span className="reason__index" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="reason__icon">{reason.icon}</span>
              <h3 dangerouslySetInnerHTML={{ __html: reason.title }} />
              <p>{reason.body}</p>
            </article>
          ))}
        </div>

        <div className="about-strip reveal">
          <div>
            <h3>Based in Ile-Ife, Osun State</h3>
            <p>
              Cooking from the heart of Ife for pickup, doorstep delivery and Friday batch drops. Serving the
              campus area, town centre and nearby streets.
            </p>
          </div>
          <div className="about-strip__contact">
            <span>Talk to the kitchen</span>
            <a href={whatsappLink('Hello Cushy Cuisine! I have a question.')} target="_blank" rel="noopener noreferrer">
              <WaIcon />
              {DISPLAY_PHONE}
            </a>
            <a className="about-strip__call" href="tel:+2349154106858">
              Or call directly
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
