import { useState } from 'react'
import Logo from './Logo'
import Icon from './Icon'

export default function Navbar({ count, onBag }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="nav">
      <button className="nav-menu" aria-expanded={open} aria-controls="nav-links" aria-label="Menu" onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <nav id="nav-links" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main">
        <a href="#advantages" onClick={close}>Advantages</a>
        <a href="#reviews" onClick={close}>Reviews</a>
        <a href="#tower" onClick={close}>Features</a>
      </nav>
      <a className="nav-logo" href="#top"><Logo /></a>
      <div className="nav-right">
        <a href="#duo">Duo</a>
        <a href="#footer">Contact</a>
        <button onClick={onBag}>Bag ({count})</button>
      </div>
    </header>
  )
}
