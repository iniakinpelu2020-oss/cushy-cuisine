import { useState } from 'react'
import { CATEGORIES, DISHES, naira, type Category } from '../data'

type Filter = 'All' | Category

interface MenuSectionProps {
  cart: Record<string, number>
  onAdd: (id: string) => void
  onDecrement: (id: string) => void
}

const FILTERS: Filter[] = ['All', ...CATEGORIES]

function DishImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`dish__media${failed ? ' is-fallback' : ''}`}>
      {failed ? (
        <span className="dish__media-fallback" aria-hidden="true">
          <svg viewBox="0 0 48 40">
            <path d="M5 31h38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M9 28a15 15 0 0 1 30 0" fill="currentColor" opacity=".85" />
            <circle cx="24" cy="5" r="2.6" fill="currentColor" />
          </svg>
        </span>
      ) : (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

export default function MenuSection({ cart, onAdd, onDecrement }: MenuSectionProps) {
  const [filter, setFilter] = useState<Filter>('All')
  const dishes = filter === 'All' ? DISHES : DISHES.filter((dish) => dish.category === filter)

  return (
    <section className="section menu" id="menu">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="eyebrow">
              <span className="dot" aria-hidden="true" />
              The menu
            </span>
            <h2 className="section__title">Pick your plate, we handle the rest.</h2>
          </div>
          <p className="section__lead">
            Prices are per plate and include packaging. Tap <strong>Add</strong> to build an order — nothing is
            charged here, your summary goes straight to WhatsApp so we can confirm availability and timing.
          </p>
        </div>

        <div className="filters" role="tablist" aria-label="Menu categories">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={`chip${filter === item ? ' is-active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="dish-grid">
          {dishes.map((dish, index) => {
            const qty = cart[dish.id] ?? 0
            return (
              <article
                className="dish"
                key={dish.id}
                style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}
              >
                <DishImage src={dish.image} alt={dish.name} />
                <div className="dish__body">
                  <div className="dish__top">
                    <span
                      className={`badge ${
                        dish.availability === 'Available Today' ? 'badge--today' : 'badge--friday'
                      }`}
                    >
                      <span className="badge__dot" aria-hidden="true" />
                      {dish.availability}
                    </span>
                    {dish.tag ? <span className="dish__tag">{dish.tag}</span> : null}
                  </div>
                  <h3 className="dish__name">{dish.name}</h3>
                  <p className="dish__desc">{dish.description}</p>
                  <div className="dish__foot">
                    <div className="dish__price">
                      {naira(dish.price)}
                      <span>{dish.category}</span>
                    </div>
                    {qty > 0 ? (
                      <div className="stepper" aria-label={`${dish.name} quantity`}>
                        <button type="button" onClick={() => onDecrement(dish.id)} aria-label="Remove one">
                          −
                        </button>
                        <span aria-live="polite">{qty}</span>
                        <button type="button" onClick={() => onAdd(dish.id)} aria-label="Add one">
                          +
                        </button>
                      </div>
                    ) : (
                      <button className="add-btn" type="button" onClick={() => onAdd(dish.id)}>
                        <span aria-hidden="true">+</span> Add
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <p className="menu__note reveal">
          Menu items are sample placeholders for this preview. Availability, prices and Friday batches are
          confirmed on WhatsApp before cooking.
        </p>
      </div>
    </section>
  )
}
