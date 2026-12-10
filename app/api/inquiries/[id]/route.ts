import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

const STATUSES = ['NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'] as const
type InquiryStatus = (typeof STATUSES)[number]

async function requireAdmin() {
  const session = await getServerSession(authOptions)
  if (!session || session.user?.role !== 'ADMIN') return null
  return session
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const status = body?.status as InquiryStatus | undefined

  if (!status || !STATUSES.includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
  }

  try {
    const inquiry = await prisma.inquiry.update({ where: { id: params.id }, data: { status } })
    return NextResponse.json({ id: inquiry.id, status: inquiry.status })
  } catch (error) {
    console.error('[inquiries] status update failed', error)
    return NextResponse.json({ error: 'Could not update the inquiry' }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  await prisma.inquiry.delete({ where: { id: params.id } }).catch(() => undefined)
  return NextResponse.json({ ok: true })
}
