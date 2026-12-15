import { useEffect, useRef, useState } from 'react'
import { currency, hero, heroWord, products } from '../data'
import { createLoop } from '../sound'
import Icon from './Icon'
import Word from './Word'

// Counts up from zero once, after the opening animation reaches the price card.
function useCountUp(to, delay) {
  const [value, setValue] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches ? to : 0,
  )
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const start = performance.now() + delay
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 900))
      setValue(Math.round(to * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to, delay])
  return value
}

export default function Hero({ onAdd }) {
  const [playing, setPlaying] = useState(false)
  const letters = useRef([])
  const section = useRef(null)
  const one = products.one
  const price = useCountUp(one.price, 4000)

  // The round button on the speaker plays a beat, and the letters move with it.
  useEffect(() => {
    if (!playing) return
    const loop = createLoop()
    const nodes = letters.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    function draw() {
      loop.levels(nodes.length).forEach((level, i) => {
        nodes[i].style.transform = `scaleY(${1 + level * level * 0.3})`
      })
      frame = requestAnimationFrame(draw)
    }
    if (!still) draw()

    // Stop once the hero is scrolled away.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false)
    })
    observer.observe(section.current)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      loop.stop()
      nodes.forEach((node) => {
        if (node) node.style.transform = ''
      })
    }
  }, [playing])

  return (
    <section className="hero" id="top" ref={section}>
      <Word as="h1" text={heroWord} aria-label={heroWord} className="hero-word" letterRef={(node, i) => { letters.current[i] = node }} />

      <img className="hero-speaker" src={one.image} width="1200" height="1200" alt={`${one.name}, a gloss black speaker with a ring of white-blue light`} />
      <div className="hero-waves" aria-hidden="true" />

      <svg className="hero-line" aria-hidden="true">
        <line x1="50%" y1="67%" x2="63%" y2="78%" />
      </svg>
      <button className={playing ? 'spot hero-spot on' : 'spot hero-spot'} aria-pressed={playing} aria-label="Play a sound demo" title="Play a sound demo" onClick={() => setPlaying(!playing)} />

      <div className="hero-rating">
        <div className="faces" aria-hidden="true"><i /><i /><i /></div>
        <div>
          <p className="stars" role="img" aria-label={`${hero.rating.stars} out of 5 stars`}>{'★'.repeat(hero.rating.stars)}</p>
          <p>{hero.rating.label}</p>
        </div>
      </div>

      <div className="hero-buy">
        <img src={one.image} width="1200" height="1200" alt="" />
        <div>
          <p className="hero-price">{currency}{price}</p>
          <p>{hero.text}</p>
        </div>
        <button className="ring-button" onClick={() => onAdd('one')} aria-label={`Add ${one.name} to bag`} title="Add to bag"><Icon name="out" /></button>
      </div>
    </section>
  )
}
