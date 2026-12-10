'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle, Minus, Plus, ShoppingBag, Trash2, Send } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { formatPrice } from '@/lib/utils'

export default function CartPage() {
  const { items, total, ready, update, remove, clear } = useCart()
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submitOrder(event: React.FormEvent) {
    event.preventDefault()
    setStatus('sending')
    setError('')

    const lines = items
      .map((item) => `${item.quantity} × ${item.name} — ${formatPrice(item.price * item.quantity)}`)
      .join('\n')
    const message = `Order request:\n${lines}\n\nTotal: ${formatPrice(total)}${form.notes ? `\n\nNotes: ${form.notes}` : ''}`

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          subject: 'Order request',
          message,
        }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        setError(data.error || 'We could not send your order. Please try again.')
        setStatus('error')
        return
      }

      clear()
      setForm({ name: '', email: '', phone: '', notes: '' })
      setStatus('sent')
    } catch {
      setError('We could not send your order. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-sm">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Order sent</h2>
          <p className="text-gray-600 mb-6">
            Thank you. The atelier has your order and will confirm the total and delivery by e-mail.
          </p>
          <Link
            href="/products"
            className="inline-flex bg-teal-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-800 transition"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  if (!ready) {
    return <div className="min-h-screen bg-gray-50" />
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-sm">
          <ShoppingBag className="h-14 w-14 text-teal-700/40 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-gray-600 mb-6">Add a piece from the collection to begin.</p>
          <Link
            href="/products"
            className="inline-flex bg-teal-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-800 transition"
          >
            Browse the collection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-teal-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Your Cart</h1>
          <p className="text-white/90 max-w-2xl">
            Send the order to the atelier. We confirm the total and delivery by e-mail, then arrange payment.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
          <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 sm:p-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{item.category}</p>
                  <h2 className="font-semibold line-clamp-2">{item.name}</h2>
                  <p className="text-gold-600 font-bold mt-1">{formatPrice(item.price)}</p>

                  <div className="mt-3 flex items-center justify-between gap-3 flex-wrap">
                    <div className="inline-flex items-center rounded-full border border-gray-200">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => update(item.id, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => update(item.id, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600 transition"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
                <p className="font-semibold tabular-nums hidden sm:block">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}

            <div className="flex items-center justify-between p-4 sm:p-6">
              <button
                type="button"
                onClick={clear}
                className="text-sm text-gray-500 hover:text-red-600 transition"
              >
                Clear cart
              </button>
              <p className="text-lg font-bold">
                Total <span className="text-gold-600 ml-2">{formatPrice(total)}</span>
              </p>
            </div>
          </div>

          <form onSubmit={submitOrder} className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold">Send your order</h2>
            <p className="text-sm text-gray-600">
              No payment is taken online. The atelier replies with a confirmation and payment options.
            </p>

            {status === 'error' && (
              <p className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </p>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                minLength={2}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                placeholder="Delivery city, ring size, gift note..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-teal-700 text-white py-3 rounded-xl font-semibold hover:bg-teal-800 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? 'Sending...' : 'Send order request'}
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
