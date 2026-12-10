'use client'

export type CartItem = {
  id: string
  name: string
  price: number
  image: string
  category: string
  quantity: number
}

const STORAGE_KEY = 'benaiah.cart.v1'
const MAX_QUANTITY = 20

export function readCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item?.id === 'string' &&
          typeof item?.name === 'string' &&
          typeof item?.price === 'number' &&
          Number.isInteger(item?.quantity) &&
          item.quantity > 0,
      )
      .map((item) => ({ ...item, quantity: Math.min(MAX_QUANTITY, item.quantity) }))
  } catch {
    return []
  }
}

export function writeCart(items: CartItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event('benaiah:cart'))
}

export function addItem(items: CartItem[], product: Omit<CartItem, 'quantity'>, quantity = 1): CartItem[] {
  const existing = items.find((item) => item.id === product.id)
  if (!existing) {
    return [...items, { ...product, quantity: Math.min(MAX_QUANTITY, Math.max(1, quantity)) }]
  }
  return items.map((item) =>
    item.id === product.id
      ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + quantity) }
      : item,
  )
}

export function setQuantity(items: CartItem[], id: string, quantity: number): CartItem[] {
  if (quantity <= 0) return items.filter((item) => item.id !== id)
  return items.map((item) =>
    item.id === id ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) } : item,
  )
}

export function removeItem(items: CartItem[], id: string): CartItem[] {
  return items.filter((item) => item.id !== id)
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}
