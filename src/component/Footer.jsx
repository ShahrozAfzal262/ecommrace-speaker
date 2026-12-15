import { useState } from 'react'
import { brand, footer, footerWord } from '../data'
import Icon from './Icon'
import Reveal from './Reveal'
import Word from './Word'

const year = new Date().getFullYear()

export default function Footer() {
  const [message, setMessage] = useState('')

  // TODO: send the address to your email service here.
  function onSubmit(event) {
    event.preventDefault()
    setMessage('Sign-up is not open yet. Please check back soon.')
  }

  return (
    <footer className="footer dots" id="footer">
      <Reveal className="footer-top wrap">
        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3>{column.title}</h3>
            {column.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>
        ))}
        <form onSubmit={onSubmit}>
          <label htmlFor="email">Subscribe to <br />get Our Newsletter</label>
          <div className="footer-field">
            <input id="email" name="email" type="email" autoComplete="email" placeholder="Enter your email" required />
            <button>Subscribe</button>
          </div>
          <p role="status">{message}</p>
        </form>
      </Reveal>
      <div className="footer-bar">
        <p>© {year} {brand}</p>
        {footer.legal.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        <div className="footer-social">
          {footer.social.map(([icon, label, href]) => (
            <a key={icon} className="ring-button" href={href} aria-label={label}><Icon name={icon} /></a>
          ))}
        </div>
      </div>
      <Reveal className="footer-glow">
        <div className="footer-word" data-depth="-0.07"><Word text={footerWord} /></div>
      </Reveal>
    </footer>
  )
}
