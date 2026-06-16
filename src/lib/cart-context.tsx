"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type CartItem = {
  bookId: string
  title: string
  imageLink: string
  price: number
  quantity: number
}

type CartContext = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (bookId: string) => void
  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext_ = createContext<CartContext | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.bookId === item.bookId)
      if (existing) {
        return prev.map((i) =>
          i.bookId === item.bookId ? { ...i, quantity: i.quantity + 1 } : i,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }, [])

  const removeItem = useCallback((bookId: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.bookId === bookId)
      if (existing && existing.quantity > 1) {
        return prev.map((i) =>
          i.bookId === bookId ? { ...i, quantity: i.quantity - 1 } : i,
        )
      }
      return prev.filter((i) => i.bookId !== bookId)
    })
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext_.Provider value={{ items, addItem, removeItem, clearCart, total, itemCount }}>
      {children}
    </CartContext_.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext_)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
