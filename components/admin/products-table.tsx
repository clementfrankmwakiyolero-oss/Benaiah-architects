'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'

export type AdminProduct = {
  id: string
  name: string
  description: string
  price: number
  stock: number
  image: string
  badge: string | null
  featured: boolean
  categoryId: string
  categoryName: string
}

export type AdminCategory = { id: string; name: string }

type FormState = {
  name: string
  description: string
  price: string
  stock: string
  image: string
  categoryId: string
  badge: string
  featured: boolean
}

const emptyForm = (categoryId: string): FormState => ({
  name: '',
  description: '',
  price: '',
  stock: '0',
  image: '/images/ring.png',
  categoryId,
  badge: '',
  featured: false,
})

export function ProductsTable({
  initialProducts,
  categories,
}: {
  initialProducts: AdminProduct[]
  categories: AdminCategory[]
}) {
  const router = useRouter()
  const [products, setProducts] = useState(initialProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<AdminProduct | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm(categories[0]?.id ?? ''))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  function openCreate() {
    setEditing(null)
    setForm(emptyForm(categories[0]?.id ?? ''))
    setError('')
    setModalOpen(true)
  }

  function openEdit(product: AdminProduct) {
    setEditing(product)
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
      categoryId: product.categoryId,
      badge: product.badge ?? '',
      featured: product.featured,
    })
    setError('')
    setModalOpen(true)
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image,
      images: [form.image],
      categoryId: form.categoryId,
      featured: form.featured,
      ...(form.badge ? { badge: form.badge } : {}),
    }

    try {
      const response = await fetch(editing ? `/api/products/${editing.id}` : '/api/products', {
        method: editing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        setError(data.error || 'Could not save the product.')
        return
      }

      const saved = await response.json()
      const categoryName =
        categories.find((category) => category.id === form.categoryId)?.name ?? 'Uncategorised'
      const row: AdminProduct = {
        id: saved.id,
        name: saved.name,
        description: saved.description,
        price: Number(saved.price),
        stock: saved.stock,
        image: saved.image,
        badge: saved.badge ?? null,
        featured: saved.featured,
        categoryId: saved.categoryId,
        categoryName,
      }
      setProducts((current) =>
        editing ? current.map((item) => (item.id === row.id ? row : item)) : [row, ...current],
      )
      setModalOpen(false)
      router.refresh()
    } catch {
      setError('Could not save the product.')
    } finally {
      setSaving(false)
    }
  }

  async function remove(product: AdminProduct) {
    if (!window.confirm(`Delete ${product.name}?`)) return
    setProducts((current) => current.filter((item) => item.id !== product.id))
    const response = await fetch(`/api/products/${product.id}`, { method: 'DELETE' })
    if (!response.ok) {
      setProducts((current) => [product, ...current])
      return
    }
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-teal-700 text-white py-8">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Manage Products</h1>
            <p className="text-white/80 mt-2">Add, edit, or remove products from your store.</p>
          </div>
          <button
            onClick={openCreate}
            className="bg-gold-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-gold-600 transition flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Add Product
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-teal-700"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt="" className="h-10 w-10 rounded-lg object-cover bg-gray-100" />
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{product.categoryName}</td>
                    <td className="px-6 py-4 font-semibold">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={product.stock < 10 ? 'text-red-600' : 'text-gray-900'}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => remove(product)}
                          aria-label={`Delete ${product.name}`}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                      No products match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <form onSubmit={save} className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4">
            <h2 className="text-xl font-bold">{editing ? 'Edit Product' : 'Add New Product'}</h2>

            {error && (
              <p className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</p>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                minLength={2}
                className="w-full rounded-lg border border-gray-200 px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                minLength={10}
                rows={3}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                  className="w-full rounded-lg border border-gray-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  required
                  className="w-full rounded-lg border border-gray-200 px-3 py-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  required
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 bg-white"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Badge</label>
                <select
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 bg-white"
                >
                  <option value="">None</option>
                  <option value="New">New</option>
                  <option value="Sale">Sale</option>
                  <option value="Limited">Limited</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image path</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                required
                placeholder="/images/ring.png"
                className="w-full rounded-lg border border-gray-200 px-3 py-2"
              />
              <p className="mt-1 text-xs text-gray-500">
                Existing files: /images/ring.png, /images/rings.png, /images/blacelet.png, /images/earling.png,
                /images/nicklace.png, /images/watch.png, /images/crown.png
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on the home page
            </label>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-teal-700 text-white py-2 rounded-lg font-semibold disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
