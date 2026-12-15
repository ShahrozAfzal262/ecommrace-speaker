import { currency, duoCards, duoWord, products } from '../data'
import Icon from './Icon'
import Reveal from './Reveal'
import Word from './Word'

export default function Duo({ onAdd }) {
  const duo = products.duo
  const { battery, sound } = duoCards
  return (
    <section className="duo-wrap" id="duo" aria-label={duo.name}>
      <Reveal className="duo">
        <div className="duo-word" data-depth="-0.08"><Word text={duoWord} /></div>
        <img data-float data-depth="0.1" className="duo-image" src={duo.image} width="1900" height="1300" alt={`Two ${duo.name} speakers leaning apart, each with a lime ring of light`} />
        <div className="duo-battery" data-tilt>
          <img src={products.can.image} width="1000" height="1500" alt="" />
          <div>
            <p className="duo-hours">{battery.value} <small>{battery.unit}</small></p>
            <p>{battery.text}</p>
          </div>
        </div>
        <div className="glow-card duo-sound" data-tilt>
          <h3>{sound.title}</h3>
          <p className="glow-value">{sound.value}</p>
          <p>{sound.text}</p>
          <button className="pill" onClick={() => onAdd('duo')}>Add to bag, {currency}{duo.price} <Icon name="out" /></button>
        </div>
      </Reveal>
    </section>
  )
}
