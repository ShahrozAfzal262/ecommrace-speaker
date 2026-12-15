import { useRef, useState } from 'react'
import { currency, features, products, towerTitle } from '../data'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Features({ onAdd }) {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const tower = products.tower
  const feature = features[active]

  function onKeyDown(event) {
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!by) return
    event.preventDefault()
    const next = (active + by + features.length) % features.length
    setActive(next)
    tabs.current[next].focus()
  }

  return (
    <section className="tower dots" id="tower">
      <Reveal className="tower-stage wrap">
        <img data-depth="0.09" className="tower-image" src={tower.image} width="1200" height="1600" alt={`${tower.name}, a graphite floor speaker with a vertical strip of cyan light`} />
        <div className="tower-copy">
          <h2 className="line">{towerTitle[0]} <span>{towerTitle[1]}</span></h2>
          <p className="tower-label line">our features</p>
          <div className="tower-tabs" role="tablist" aria-label={`${tower.name} features`} aria-orientation="vertical" onKeyDown={onKeyDown}>
            {features.map((item, i) => (
              <button
                key={item.tab}
                ref={(node) => { tabs.current[i] = node }}
                id={`tab-${i}`}
                role="tab"
                aria-selected={i === active}
                aria-controls="tower-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>
        <div data-tilt className="glow-card tower-card" id="tower-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
          <div key={active} className="swap">
            <h3>{feature.title}</h3>
            <p className="glow-value">{feature.value}</p>
            <p>{feature.text}</p>
          </div>
          <button className="pill" onClick={() => onAdd('tower')}>Add to bag, {currency}{tower.price} <Icon name="out" /></button>
        </div>
      </Reveal>
    </section>
  )
}
