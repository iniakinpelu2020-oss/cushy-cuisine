import { useEffect, useMemo, useState } from 'react'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import WhySection from './components/WhySection'
import FridayBand from './components/FridayBand'
import OrderTray from './components/OrderTray'
import Footer from './components/Footer'
import { DISHES, type Dish } from './data'

export interface CartLine {
  dish: Dish
  qty: number
  lineTotal: number
}

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({})

  const addItem = (id: string) => setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  const decrementItem = (id: string) =>
    setCart((current) => {
      const qty = (current[id] ?? 0) - 1
      const next = { ...current }
      if (qty <= 0) delete next[id]
      else next[id] = qty
      return next
    })
  const removeItem = (id: string) =>
    setCart((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  const clearCart = () => setCart({})

  const lines = useMemo<CartLine[]>(
    () =>
      DISHES.filter((dish) => cart[dish.id]).map((dish) => ({
        dish,
        qty: cart[dish.id],
        lineTotal: dish.price * cart[dish.id],
      })),
    [cart],
  )

  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0)
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0)

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Preloader />
      <Header />
      <main id="top">
        <Hero />
        <MenuSection
          cart={cart}
          onAdd={addItem}
          onDecrement={decrementItem}
        />
        <WhySection />
        <FridayBand />
      </main>
      <Footer />
      <OrderTray
        lines={lines}
        itemCount={itemCount}
        total={total}
        onAdd={addItem}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onClear={clearCart}
      />
    </>
  )
}
