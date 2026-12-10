import { prisma } from '@/lib/prisma'
import { InquiriesTable, type AdminInquiry } from '@/components/admin/inquiries-table'

export const dynamic = 'force-dynamic'

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } })

  const rows: AdminInquiry[] = inquiries.map((inquiry) => ({
    id: inquiry.id,
    name: inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone,
    subject: inquiry.subject,
    message: inquiry.message,
    status: inquiry.status,
    date: inquiry.createdAt.toISOString().slice(0, 10),
  }))

  return <InquiriesTable initialInquiries={rows} />
}
