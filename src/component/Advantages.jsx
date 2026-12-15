import { useRef, useState } from 'react'
import { advantages, advantagesText, products } from '../data'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Advantages({ onAdd }) {
  const track = useRef(null)
  const [edge, setEdge] = useState('start')

  function move(direction) {
    const el = track.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: still ? 'auto' : 'smooth' })
  }

  function onScroll() {
    const el = track.current
    if (el.scrollLeft < 8) setEdge('start')
    else if (el.scrollLeft + el.clientWidth > el.scrollWidth - 8) setEdge('end')
    else setEdge('middle')
  }

  return (
    <section className="advantages dots" id="advantages">
      <div className="wrap">
        <Reveal className="adv-head">
          <h2 className="line">{advantagesText.title[0]} <span>{advantagesText.title[1]}</span></h2>
          <p className="line">{advantagesText.intro}</p>
        </Reveal>

        <Reveal>
          <ul className="adv-track" ref={track} onScroll={onScroll} tabIndex="0" aria-label="Advantages">
            {advantages.map((item, i) => {
              const product = products[item.product]
              return (
                <li key={item.stat} data-tilt className={`adv-card ${item.tone}`} style={{ '--i': i % 2 }}>
                  <img data-depth="0.07" className={`adv-${item.product}`} src={product.image} alt={`${product.name}, ${product.finish}`} />
                  <i className="adv-link" aria-hidden="true" />
                  <div className="adv-stat">
                    <p>{item.text}</p>
                    <p className="adv-number">{item.stat}</p>
                  </div>
                  <button className="ring-button" onClick={() => onAdd(item.product)} aria-label={`Add ${product.name} to bag`} title="Add to bag">
                    <Icon name="out" />
                  </button>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal className="adv-foot">
          <div className="arrows">
            <button className="round" onClick={() => move(-1)} disabled={edge === 'start'} aria-label="Previous"><Icon name="left" /></button>
            <button className="round" onClick={() => move(1)} disabled={edge === 'end'} aria-label="Next"><Icon name="right" /></button>
          </div>
          <p className="line">{advantagesText.foot}</p>
        </Reveal>
      </div>
    </section>
  )
}
