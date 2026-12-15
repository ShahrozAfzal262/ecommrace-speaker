import { useEffect, useRef, useState } from 'react'
import { currency, products } from '../data'
import Icon from './Icon'

export default function Bag({ open, bag, onClose, onChange }) {
  const dialog = useRef(null)
  const [message, setMessage] = useState('')
  const items = Object.entries(bag)
  const total = items.reduce((sum, [id, qty]) => sum + products[id].price * qty, 0)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  function handleClose() {
    setMessage('')
    onClose()
  }

  return (
    <dialog
      ref={dialog}
      className="bag"
      data-lenis-prevent
      aria-labelledby="bag-title"
      onClose={handleClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="bag-inner">
        <div className="bag-head">
          <h2 id="bag-title">Your bag</h2>
          <button className="round" onClick={() => dialog.current.close()} aria-label="Close bag"><Icon name="close" /></button>
        </div>

        {items.length === 0 ? (
          <p>Nothing in here yet. Add a speaker and it will wait for you.</p>
        ) : (
          <>
            <ul>
              {items.map(([id, qty]) => {
                const product = products[id]
                return (
                  <li key={id}>
                    <img src={product.image} alt="" />
                    <div>
                      <p className="bag-name">{product.name}</p>
                      <p className="bag-finish">{product.finish}</p>
                      <div className="bag-qty">
                        <button onClick={() => onChange(id, -1)} aria-label={`Remove one ${product.name}, ${product.finish}`}><Icon name="minus" /></button>
                        <span>{qty}</span>
                        <button onClick={() => onChange(id, 1)} aria-label={`Add one more ${product.name}, ${product.finish}`}><Icon name="plus" /></button>
                      </div>
                    </div>
                    <p>{currency}{(product.price * qty).toLocaleString('en')}</p>
                  </li>
                )
              })}
            </ul>
            <div className="bag-foot">
              <p className="bag-total"><span>Total</span><span>{currency}{total.toLocaleString('en')}</span></p>
              {/* TODO: connect a payment provider here. */}
              <button className="button" onClick={() => setMessage('Checkout is not open yet. Your bag is saved on this device.')}>Check out</button>
              <p role="status">{message}</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
