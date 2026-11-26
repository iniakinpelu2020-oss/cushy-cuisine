import { whatsappLink } from '../data'
import { WaIcon } from './Header'

const STEPS = [
  { step: '01', title: 'Pick your Friday items', body: 'Small chops boxes, jollof batches and grill platters are marked “Order for Friday”.' },
  { step: '02', title: 'Send it by Thursday 6pm', body: 'Your WhatsApp summary reaches us directly so we can lock your slot in the batch.' },
  { step: '03', title: 'Collect or receive on Friday', body: 'We confirm your ready time and rider details in the same chat.' },
]

export default function FridayBand() {
  return (
    <section className="section friday" id="friday">
      <div className="container">
        <div className="friday__card reveal">
          <div className="friday__glow" aria-hidden="true" />
          <div className="friday__copy">
            <span className="eyebrow eyebrow--light">
              <span className="dot" aria-hidden="true" />
              Friday drops &amp; batch pre-orders
            </span>
            <h2>
              Order ahead.
              <br />
              Friday sorts itself out.
            </h2>
            <p>
              Every Friday we cook a limited batch of jollof, grill and small chops. Pre-order through the week
              and your food is packed and timed for you — no queueing, no sold-out messages.
            </p>
            <div className="friday__actions">
              <a
                className="btn btn--primary"
                href={whatsappLink(
                  "Hello Cushy Cuisine! I'd like to pre-order for Friday. Here's what I want: ",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WaIcon />
                Pre-order for Friday
              </a>
              <a className="btn btn--outline-light" href="#menu">
                See Friday specials
              </a>
            </div>
            <span className="friday__deadline">Batch closes Thursday, 6:00pm WAT</span>
          </div>

          <ol className="friday__steps">
            {STEPS.map((item) => (
              <li key={item.step}>
                <span aria-hidden="true">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
