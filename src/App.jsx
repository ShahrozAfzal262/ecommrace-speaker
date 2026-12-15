import { useEffect, useState } from 'react'
import { hero, products } from './data'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import VideoHero from './component/VideoHero'
import Collaborate from './component/Collaborate'
import Advantages from './component/Advantages'
import Buyers from './component/Buyers'
import Duo from './component/Duo'
import Features from './component/Features'
import Footer from './component/Footer'
import Bag from './component/Bag'
import { startMotion } from './motion'
import './App.css'

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem('bag')) ?? {}
    return Object.fromEntries(
      Object.entries(saved).filter(([id, qty]) => products[id] && Number.isInteger(qty) && qty > 0),
    )
  } catch {
    return {}
  }
}

export default function App() {
  const [bag, setBag] = useState(loadBag)
  const [bagOpen, setBagOpen] = useState(false)

  useEffect(() => startMotion(), [])

  useEffect(() => {
    try {
      localStorage.setItem('bag', JSON.stringify(bag))
    } catch {
      // Storage can be blocked; the bag still works for this visit.
    }
  }, [bag])

  function changeQty(id, by) {
    setBag((current) => {
      const { [id]: qty = 0, ...rest } = current
      return qty + by > 0 ? { ...current, [id]: qty + by } : rest
    })
  }

  function add(id) {
    changeQty(id, 1)
    setBagOpen(true)
  }

  const count = Object.values(bag).reduce((sum, qty) => sum + qty, 0)

  return (
    <>
      {!hero.useVideo && <Navbar count={count} onBag={() => setBagOpen(true)} />}
      <main>
        {hero.useVideo ? <VideoHero onAdd={add} /> : <Hero onAdd={add} />}
        <Collaborate />
        <Advantages onAdd={add} />
        <Buyers />
        <Duo onAdd={add} />
        <Features onAdd={add} />
      </main>
      <Footer />
      {hero.useVideo && count > 0 && (
        <button className="bag-pill" onClick={() => setBagOpen(true)}>Bag ({count})</button>
      )}
      <Bag open={bagOpen} bag={bag} onClose={() => setBagOpen(false)} onChange={changeQty} />
    </>
  )
}
