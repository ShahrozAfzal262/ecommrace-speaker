import { useState } from 'react'
import { buyersTitle, reviews } from '../data'
import Icon from './Icon'
import Reveal from './Reveal'

const ghosts = Array.from({ length: 7 }, (_, i) => <i key={i} />)

export default function Buyers() {
  const [start, setStart] = useState(0)
  const move = (by) => setStart((start + by + reviews.length) % reviews.length)
  const shown = [0, 1, 2].map((n) => reviews[(start + n) % reviews.length])

  return (
    <section className="buyers" id="reviews">
      <div className="ghosts top" aria-hidden="true">{ghosts}</div>
      <Reveal>
        <h2 className="line">{buyersTitle}</h2>
        <div className="buyers-row">
          <i className="ghost-side" aria-hidden="true" />
          <ul aria-live="polite">
            {shown.map((review, i) => (
              <li key={`${start}-${i}`} data-tilt className="review" style={{ '--i': i }}>
                <div className="review-head">
                  {review.photo ? (
                    <img className="face" src={review.photo} width="72" height="72" alt="" />
                  ) : (
                    <i className={`face face-${(start + i) % 3}`} aria-hidden="true" />
                  )}
                  {review.logo && <img className="review-logo" src={review.logo} width="360" height="120" alt="" />}
                </div>
                <blockquote>“{review.text}”</blockquote>
                <p className="review-name">{review.name}</p>
                <p className="review-detail">{review.detail}{review.sample && ' · Sample review'}</p>
              </li>
            ))}
          </ul>
          <i className="ghost-side" aria-hidden="true" />
        </div>
      </Reveal>
      <div className="ghosts bottom" aria-hidden="true">{ghosts}</div>
      <div className="buyers-arrows">
        <button onClick={() => move(-1)} aria-label="Previous review"><Icon name="prev" /></button>
        <button onClick={() => move(1)} aria-label="Next review"><Icon name="next" /></button>
      </div>
    </section>
  )
}
