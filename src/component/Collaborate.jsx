import { useEffect, useRef, useState } from 'react'
import { collaborate } from '../data'
import Reveal from './Reveal'

// Counts from 0 to `to` the first time the number scrolls into view.
function Count({ to }) {
  const ref = useRef(null)
  const [value, setValue] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? to : 0))

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1400)
        setValue(Math.round(to * (1 - (1 - t) ** 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to])

  return <span ref={ref}>{value}</span>
}

export default function Collaborate() {
  const { title, lines, email, card, stats } = collaborate
  // The words "inbox us" become an email link.
  const [before, after] = lines[0].split('inbox us')
  return (
    <section className="collab">
      <Reveal className="collab-text">
        <h2 className="line">{title}</h2>
        <p className="line">
          {before}
          {after !== undefined && <><a href={`mailto:${email}`}>inbox us</a>{after}</>}
          <br />
          {lines[1]}
        </p>
      </Reveal>
      <div className="collab-rule" aria-hidden="true"><i /><i /></div>
      <Reveal className="collab-card-wrap">
        <div className="collab-card">
          <svg className="collab-ribbon" viewBox="0 0 380 150" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fold" x1="0" x2="1">
                <stop offset="0" stopColor="#ff1464" />
                <stop offset="0.45" stopColor="#c80f4f" />
                <stop offset="1" stopColor="#ff1464" />
              </linearGradient>
            </defs>
            <path d="M0 0H185L262 26C292 36 288 58 276 72C264 86 270 104 300 114L380 141V150H372L238 104C208 94 204 72 216 58C228 44 224 30 196 20Z" fill="#ff1464" />
            <path d="M262 26C292 36 288 58 276 72C264 86 270 104 300 114L292 117C262 107 256 88 268 74C280 60 284 40 254 29Z" fill="url(#fold)" />
          </svg>
          <svg className="collab-logo" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="#ff1464" />
            <circle cx="9" cy="12" r="9" fill="#fff" />
            <circle cx="6" cy="12" r="6" fill="#ff1464" />
          </svg>
          <h3>{card}</h3>
          <ul>
            {stats.map((stat) => (
              <li key={stat.label}>
                <p className="collab-number">
                  <Count to={stat.value} />{stat.suffix}
                  {stat.up && <span className="collab-up" aria-label="rising">▲</span>}
                </p>
                <p>{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
