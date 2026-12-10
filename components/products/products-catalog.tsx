'use client'

import { useMemo, useState } from 'react'
import { Grid, List, Search, ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { formatPrice } from '@/lib/utils'

export type CatalogProduct = {
  id: string
  name: string
  price: number
  oldPrice: number | null
  image: string
  category: string
  badge: string | null
}

const baseCategories = ['All', 'Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Watches', 'Crowns']

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
}

export function ProductsCatalog({
  products,
  initialQuery = '',
  initialCategory = 'All',
}: {
  products: CatalogProduct[]
  initialQuery?: string
  initialCategory?: string
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [addedId, setAddedId] = useState<string | null>(null)
  const { add } = useCart()

  const categories = useMemo(() => {
    const names = Array.from(new Set(products.map((product) => product.category)))
    return Array.from(new Set([...baseCategories, ...names]))
  }, [products])

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category.toLowerCase() === selectedCategory.toLowerCase()
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      query.length === 0 ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  function addToCart(product: CatalogProduct) {
    add(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      },
      1,
    )
    setAddedId(product.id)
    window.setTimeout(() => setAddedId((current) => (current === product.id ? null : current)), 1800)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-teal-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Collection</h1>
          <p className="text-white/90 max-w-2xl">
            Discover our handcrafted jewelry pieces, from everyday elegance to statement luxury.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-teal-700"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                    selectedCategory.toLowerCase() === category.toLowerCase()
                      ? 'bg-teal-700 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-teal-700 text-white' : 'bg-gray-100'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-teal-700 text-white' : 'bg-gray-100'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 container mx-auto px-4">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'
                : 'space-y-4'
            }
          >
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group ${
                  viewMode === 'list' ? 'flex gap-6 p-4' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-48 h-48' : 'aspect-square'}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-teal-700 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className={viewMode === 'list' ? 'flex-1 flex flex-col justify-center' : 'p-4'}>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</span>
                  <h3 className="font-semibold mt-1 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-gold-600 font-bold text-lg">{formatPrice(product.price)}</span>
                    {product.oldPrice && (
                      <span className="text-gray-400 line-through text-sm">{formatPrice(product.oldPrice)}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="mt-4 bg-teal-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-teal-800 transition w-full inline-flex items-center justify-center gap-2"
                  >
                    {addedId === product.id ? (
                      <>
                        <Check className="h-4 w-4" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4" /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export { titleCase }
