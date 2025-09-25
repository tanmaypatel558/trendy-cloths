import React from 'react'
import { useCart } from '../context/CartContext'

export default function Checkout() {
  const { items, totalPrice, clear } = useCart()

  function handleWhatsAppCheckout() {
    const phone = '919023339696'
    const lines = items.map((i, idx) => `${idx + 1}. ${i.name} (₹${i.price})\n   Color: ${i.color}, Size: ${i.size}, Qty: ${i.quantity}\n   Image: ${i.image}`)
    const text = encodeURIComponent(`Hello! I want to place an order:\n\n${lines.join('\n\n')}\n\nTotal: ₹${totalPrice}`)
    const url = `https://wa.me/${phone}?text=${text}`
    window.open(url, '_blank')
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Checkout</h1>
        <p className="muted">Review your items and proceed to WhatsApp.</p>
      </header>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="card">
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            {items.map((i) => (
              <li key={`${i.productId}-${i.color}-${i.size}`} style={{ marginBottom: 8 }}>
                {i.name} — ₹{i.price} × {i.quantity} ({i.color}/{i.size})
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: 700, marginTop: 12 }}>Total: ₹{totalPrice}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" onClick={handleWhatsAppCheckout}>Checkout on WhatsApp</button>
            <button className="btn" onClick={clear}>Clear cart</button>
          </div>
        </div>
      )}
    </div>
  )
}


