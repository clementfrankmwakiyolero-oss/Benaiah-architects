import { prisma } from '@/lib/prisma'
import { ProductsCatalog, type CatalogProduct } from '@/components/products/products-catalog'

export const dynamic = 'force-dynamic'

type SearchParams = Promise<{ q?: string; cat?: string }> | { q?: string; cat?: string }

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const query = typeof params.q === 'string' ? params.q : ''
  const category = typeof params.cat === 'string' ? params.cat : 'All'

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  })

  const catalog: CatalogProduct[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    price: Number(product.price),
    oldPrice: product.oldPrice ? Number(product.oldPrice) : null,
    image: product.image,
    category: product.category.name,
    badge: product.badge,
  }))

  return (
    <ProductsCatalog
      products={catalog}
      initialQuery={query}
      initialCategory={category || 'All'}
    />
  )
}
