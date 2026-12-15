import { useEffect, useRef, useState } from 'react'
import { hero, heroWord, products } from '../data'
import Icon from './Icon'

// The video plays by itself on a loop, like the Dribbble shot.
// While it shows the opening screen, transparent links sit over the labels drawn in it.
export default function VideoHero({ onAdd }) {
  const video = useRef(null)
  const bar = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [onHero, setOnHero] = useState(true)

  useEffect(() => {
    const el = video.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    // With motion off, or if autoplay is blocked, rest on the finished opening screen.
    const rest = () => {
      el.currentTime = hero.heroEnd
    }
    const ready = (fn) => (el.readyState > 0 ? fn() : el.addEventListener('loadedmetadata', fn, { once: true }))
    if (still) ready(rest)
    else {
      el.muted = true // React does not always set this, and browsers need it for autoplay.
      el.play().catch((error) => {
        if (error.name === 'NotAllowedError') ready(rest)
      })
    }

    let frame
    function tick() {
      if (el.duration) bar.current.style.transform = `scaleX(${el.currentTime / el.duration})`
      setOnHero(el.currentTime <= hero.heroEnd + 0.2)
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [])

  function toggle() {
    const el = video.current
    if (el.paused) el.play()
    else el.pause()
  }

  return (
    <section className={onHero ? 'vhero on-hero' : 'vhero'} id="top">
      <h1 className="sr-only">{heroWord}</h1>
      <div className="vhero-stage">
        <video
          ref={video}
          src={hero.video}
          width="1712"
          height="1220"
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Video tour of the whole page"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        {onHero && (
          <>
            <nav aria-label="Main">
              <a href="#advantages" style={{ left: '2.5%', width: '6.5%' }} aria-label="Business" />
              <a href="#reviews" style={{ left: '9.8%', width: '6.5%' }} aria-label="About us" />
              <a href="#tower" style={{ left: '17.2%', width: '6.8%' }} aria-label="Company" />
              <a href="#duo" style={{ left: '78.8%', width: '4.6%' }} aria-label="Shop" />
              <a href="#tower" style={{ left: '84%', width: '6.6%' }} aria-label="Products" />
              <a href="#footer" style={{ left: '91.5%', width: '6%' }} aria-label="Contact" />
            </nav>
            <button className="vhero-buy" onClick={() => onAdd('one')} aria-label={`Add ${products.one.name} to bag`} title="Add to bag" />
          </>
        )}
        <div className="vhero-controls">
          <button onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <span className="vhero-track" aria-hidden="true"><i ref={bar} /></span>
        </div>
      </div>
    </section>
  )
}
