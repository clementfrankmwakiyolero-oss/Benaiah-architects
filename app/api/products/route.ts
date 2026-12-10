import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { productSchema } from '@/lib/validations/product'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')

    const products = await prisma.product.findMany({
      where: {
        ...(category && { category: { name: category } }),
        ...(featured === 'true' && { featured: true }),
        ...(search && {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ],
        }),
      },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('[products] list failed', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session || session.user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const validated = productSchema.parse(body)

    const product = await prisma.product.create({
      data: {
        ...validated,
        images: Array.isArray(body.images) && body.images.length > 0 ? body.images : [validated.image],
      },
      include: { category: true },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('[products] create failed', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
