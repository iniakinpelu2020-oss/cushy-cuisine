import { useEffect, useMemo, useState } from 'react'
import type { CartLine } from '../App'
import { DISPLAY_PHONE, naira, whatsappLink } from '../data'
import { WaIcon } from './Header'

interface OrderTrayProps {
  lines: CartLine[]
  itemCount: number
  total: number
  onAdd: (id: string) => void
  onDecrement: (id: string) => void
  onRemove: (id: string) => void
  onClear: () => void
}

type Fulfilment = 'Delivery in Ile-Ife' | 'Pickup in Ile-Ife'

export default function OrderTray({
  lines,
  itemCount,
  total,
  onAdd,
  onDecrement,
  onRemove,
  onClear,
}: OrderTrayProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [fulfilment, setFulfilment] = useState<Fulfilment>('Delivery in Ile-Ife')

  useEffect(() => {
    document.body.classList.toggle('sheet-open', open)
    return () => document.body.classList.remove('sheet-open')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const message = useMemo(() => {
    const rows = lines.map((line) => `• ${line.qty} × ${line.dish.name} — ${naira(line.lineTotal)}`)
    return [
      "Hello Cushy Cuisine! I'd like to place an order.",
      '',
      ...rows,
      '',
      `Total: ${naira(total)}`,
      `Name: ${name.trim() || '(not given)'}`,
      `Fulfilment: ${fulfilment}`,
      note.trim() ? `Note: ${note.trim()}` : 'Note: —',
      '',
      'Please confirm availability and timing. Thank you!',
    ].join('\n')
  }, [lines, total, name, fulfilment, note])

  const link = whatsappLink(message)
  const hasItems = itemCount > 0

  return (
    <>
      <div className={`tray${hasItems ? ' is-visible' : ''}`} aria-hidden={!hasItems}>
        <div className="tray__inner container">
          <button className="tray__summary" type="button" onClick={() => setOpen(true)}>
            <span className="tray__count">
              <strong>{itemCount}</strong> {itemCount === 1 ? 'item' : 'items'}
            </span>
            <span className="tray__total">{naira(total)}</span>
            <span className="tray__hint">Review order ›</span>
          </button>
          <button className="btn btn--ghost btn--sm tray__review" type="button" onClick={() => setOpen(true)}>
            Review order
          </button>
          <a className="btn btn--wa btn--sm" href={link} target="_blank" rel="noopener noreferrer">
            <WaIcon />
            <span className="tray__wa-label">Send order</span>
          </a>
        </div>
      </div>

      <div className={`sheet-backdrop${open ? ' is-open' : ''}`} onClick={() => setOpen(false)} />
      <aside
        className={`sheet${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={open}
        aria-label="Your order summary"
        aria-hidden={!open}
      >
        <div className="sheet__grab" aria-hidden="true" />
        <div className="sheet__head">
          <div>
            <span className="eyebrow">
              <span className="dot" aria-hidden="true" />
              Your order
            </span>
            <h2>{hasItems ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} ready` : 'Nothing added yet'}</h2>
          </div>
          <button className="sheet__close" type="button" onClick={() => setOpen(false)} aria-label="Close order summary">
            ×
          </button>
        </div>

        <div className="sheet__body">
          {hasItems ? (
            <ul className="sheet__lines">
              {lines.map((line) => (
                <li key={line.dish.id}>
                  <img src={line.dish.image} alt="" aria-hidden="true" loading="lazy" />
                  <div className="sheet__line-info">
                    <strong>{line.dish.name}</strong>
                    <span>
                      {naira(line.dish.price)} · {line.dish.availability}
                    </span>
                    <div className="stepper stepper--sm">
                      <button type="button" onClick={() => onDecrement(line.dish.id)} aria-label={`Remove one ${line.dish.name}`}>
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => onAdd(line.dish.id)} aria-label={`Add one ${line.dish.name}`}>
                        +
                      </button>
                    </div>
                  </div>
                  <div className="sheet__line-right">
                    <strong>{naira(line.lineTotal)}</strong>
                    <button type="button" className="sheet__remove" onClick={() => onRemove(line.dish.id)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="sheet__empty">
              Add a dish from the menu and your summary will appear here, ready to send on WhatsApp.
            </p>
          )}

          <div className="field">
            <span className="field__label">How would you like it?</span>
            <div className="segmented">
              {(['Delivery in Ile-Ife', 'Pickup in Ile-Ife'] as Fulfilment[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  className={fulfilment === option ? 'is-active' : ''}
                  onClick={() => setFulfilment(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span className="field__label">Your name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Tolu"
              autoComplete="name"
              maxLength={60}
            />
          </label>

          <label className="field">
            <span className="field__label">Note for the kitchen (optional)</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Less pepper, extra dodo, address landmark…"
              rows={2}
              maxLength={240}
            />
          </label>

          <div className="sheet__total">
            <span>Total</span>
            <strong>{naira(total)}</strong>
          </div>

          <a
            className={`btn btn--wa btn--block${hasItems ? '' : ' is-disabled'}`}
            href={hasItems ? link : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!hasItems}
            onClick={(event) => {
              if (!hasItems) event.preventDefault()
            }}
          >
            <WaIcon />
            Send order on WhatsApp
          </a>
          <p className="sheet__micro">
            Opens WhatsApp with your order pre-filled to {DISPLAY_PHONE}. Nothing is charged until we confirm.
          </p>
          {hasItems ? (
            <button
              type="button"
              className="sheet__clear"
              onClick={() => {
                onClear()
                setOpen(false)
              }}
            >
              Clear order
            </button>
          ) : null}
        </div>
      </aside>
    </>
  )
}
