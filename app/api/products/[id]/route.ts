import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { productSchema } from '@/lib/validations/product'

async function requireAdmin() {
  const session = await getServerSession(authOptions)
  if (!session || session.user?.role !== 'ADMIN') return null
  return session
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const validated = productSchema.parse(body)

    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        ...validated,
        oldPrice: validated.oldPrice ?? null,
        images: Array.isArray(body.images) && body.images.length > 0 ? body.images : [validated.image],
      },
      include: { category: true },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('[products] update failed', error)
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  try {
    await prisma.product.delete({ where: { id: params.id } })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[products] delete failed', error)
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
