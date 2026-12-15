import { brand } from '../data'

export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#fff" />
        <circle cx="9" cy="12" r="9" fill="#0a1624" />
        <circle cx="6" cy="12" r="6" fill="#9fb4c4" />
      </svg>
      <span className="logo-word">{brand}</span>
    </span>
  )
}
