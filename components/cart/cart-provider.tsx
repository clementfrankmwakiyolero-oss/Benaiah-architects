'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  addItem,
  cartCount,
  cartTotal,
  readCart,
  removeItem,
  setQuantity,
  writeCart,
  type CartItem,
} from '@/lib/cart'

type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  ready: boolean
  add: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void
  update: (id: string, quantity: number) => void
  remove: (id: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setItems(readCart())
    setReady(true)
    const refresh = () => setItems(readCart())
    window.addEventListener('benaiah:cart', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('benaiah:cart', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const persist = useCallback((next: CartItem[]) => {
    setItems(next)
    writeCart(next)
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: cartCount(items),
      total: cartTotal(items),
      ready,
      add: (product, quantity = 1) => persist(addItem(readCart(), product, quantity)),
      update: (id, quantity) => persist(setQuantity(readCart(), id, quantity)),
      remove: (id) => persist(removeItem(readCart(), id)),
      clear: () => persist([]),
    }),
    [items, ready, persist],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
