import React from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider, useCart } from './context/CartContext'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import './App.css'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="nav">
            <div className="nav-left">
              <Link to="/" className="brand">Trendy Cloths</Link>
            </div>
            <div className="nav-right">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <CartLink />
            </div>
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          </Routes>
          <footer className="footer">© {new Date().getFullYear()} Trendy Cloths</footer>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

function CartLink() {
  const { totalQty } = useCart()
  return (
    <Link to="/cart" style={{ position: 'relative' }}>
      Cart {totalQty > 0 && <span style={{ background: 'var(--accent)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '12px', marginLeft: '4px' }}>{totalQty}</span>}
    </Link>
  )
}