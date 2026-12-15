// The oversized serif word. Letters arrive one after another.
export default function Word({ as: Tag = 'p', text, className = '', letterRef, ...rest }) {
  return (
    <Tag className={`word ${className}`} {...rest}>
      {[...text].map((letter, i) => (
        <span key={i} aria-hidden="true" className="letter" style={{ '--i': i }}>
          <span ref={letterRef ? (node) => letterRef(node, i) : undefined}>{letter}</span>
        </span>
      ))}
    </Tag>
  )
}
