import { prisma } from '@/lib/prisma'
import { ProductsTable, type AdminProduct } from '@/components/admin/products-table'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: 'desc' } }),
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
  ])

  const rows: AdminProduct[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    price: Number(product.price),
    stock: product.stock,
    image: product.image,
    badge: product.badge,
    featured: product.featured,
    categoryId: product.categoryId,
    categoryName: product.category.name,
  }))

  return (
    <ProductsTable
      initialProducts={rows}
      categories={categories.map((category) => ({ id: category.id, name: category.name }))}
    />
  )
}
