"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import type { Game } from "@/lib/games"

export interface CartItem extends Game {
  quantity: number
}

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  count: number
  total: number
  addItem: (game: Game) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clear: () => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (game: Game) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === game.id)
      if (existing) {
        return prev.map((i) =>
          i.id === game.id ? { ...i, quantity: i.quantity + 1 } : i,
        )
      }
      return [...prev, { ...game, quantity: 1 }]
    })
    setIsOpen(true)
  }

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id))

  const updateQuantity = (id: string, quantity: number) =>
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, quantity } : i)),
    )

  const clear = () => setItems([])

  const { count, total } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.count += item.quantity
        acc.total += item.price * item.quantity
        return acc
      },
      { count: 0, total: 0 },
    )
  }, [items])

  const value: CartContextValue = {
    items,
    isOpen,
    count,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
