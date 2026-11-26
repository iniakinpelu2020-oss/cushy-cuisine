import { useEffect, useState } from 'react'

export default function Preloader() {
  const [done, setDone] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem('cushy-intro') === 'seen'
    if (reduced || seen) return

    sessionStorage.setItem('cushy-intro', 'seen')
    setDone(false)
    document.body.classList.add('is-intro')
    const timer = window.setTimeout(() => {
      setDone(true)
      document.body.classList.remove('is-intro')
    }, 1350)
    return () => {
      window.clearTimeout(timer)
      document.body.classList.remove('is-intro')
    }
  }, [])

  if (done) return null

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader__mark">
        <span className="preloader__cloche">
          <svg viewBox="0 0 60 46" role="presentation">
            <path d="M6 36h48" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M10 33a20 20 0 0 1 40 0" fill="currentColor" opacity=".9" />
            <circle cx="30" cy="9" r="3" fill="var(--cream)" />
          </svg>
        </span>
        <span className="preloader__word">Cushy Cuisine</span>
      </div>
      <span className="preloader__wipe" />
      <span className="preloader__note">Ile-Ife · Osun State</span>
    </div>
  )
}
