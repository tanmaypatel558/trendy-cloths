import React from 'react'

const CartContext = React.createContext({
  items: [],
  addItem: (item) => {},
  removeItem: (id) => {},
  clear: () => {},
  totalQty: 0,
  totalPrice: 0
})

const STORAGE_KEY = 'cart_items'

export function CartProvider({ children }) {
  const [items, setItems] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
  })

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(newItem) {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === newItem.productId && i.color === newItem.color && i.size === newItem.size
      )
      if (idx >= 0) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + newItem.quantity }
        return copy
      }
      return [newItem, ...prev]
    })
  }

  function removeItem(key) {
    setItems((prev) => prev.filter((i) => `${i.productId}-${i.color}-${i.size}` !== key))
  }

  function clear() {
    setItems([])
  }

  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  const value = React.useMemo(() => ({ items, addItem, removeItem, clear, totalQty, totalPrice }), [items, totalQty, totalPrice])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return React.useContext(CartContext)
}


