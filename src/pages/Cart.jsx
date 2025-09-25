import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeItem, totalQty, totalPrice } = useCart()

  return (
    <div className="container">
      <header className="header">
        <h1>Your Cart</h1>
        <p className="muted">{totalQty} items · ₹{totalPrice}</p>
      </header>
      {items.length === 0 ? (
        <div className="card">
          <p>Your cart is empty.</p>
          <Link className="btn btn-primary" to="/">Continue shopping</Link>
        </div>
      ) : (
        <div className="orders">
          {items.map((i) => (
            <div key={`${i.productId}-${i.color}-${i.size}`} className="order-item" style={{ gridTemplateColumns: '80px 1fr auto' }}>
              <img src={i.image} alt={i.name} />
              <div className="order-info">
                <h3>{i.name}</h3>
                <p><strong>Color:</strong> {i.color} · <strong>Size:</strong> {i.size} · <strong>Qty:</strong> {i.quantity}</p>
                <p className="price">₹{i.price}</p>
              </div>
              <div>
                <button className="btn" onClick={() => removeItem(`${i.productId}-${i.color}-${i.size}`)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {items.length > 0 && (
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <Link className="btn" to="/">Continue shopping</Link>
          <Link className="btn btn-primary" to="/checkout">Checkout</Link>
        </div>
      )}
    </div>
  )
}


