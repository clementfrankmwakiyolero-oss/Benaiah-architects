import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { inquirySchema } from '@/lib/validations/inquiry'
import { adminEmail, emailLayout, sendEmail } from '@/lib/mail'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = inquirySchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Please check the form.' },
        { status: 400 },
      )
    }

    const session = await getServerSession(authOptions)

    const inquiry = await prisma.inquiry.create({
      data: {
        ...parsed.data,
        ...(session?.user?.email
          ? { user: { connect: { email: session.user.email } } }
          : {}),
      },
    })

    const admin = adminEmail()
    if (admin) {
      void sendEmail({
        to: admin,
        subject: `New ${inquiry.subject.toLowerCase() === 'order request' ? 'order request' : 'inquiry'}: ${inquiry.subject}`,
        replyTo: inquiry.email,
        html: emailLayout(
          inquiry.subject,
          `<strong>${inquiry.name}</strong> (${inquiry.email}${inquiry.phone ? `, ${inquiry.phone}` : ''}) wrote:<br /><br />${inquiry.message.replace(/\n/g, '<br />')}`,
        ),
        text: `${inquiry.name} (${inquiry.email}${inquiry.phone ? `, ${inquiry.phone}` : ''}):\n\n${inquiry.message}`,
      })
    }

    void sendEmail({
      to: inquiry.email,
      subject: 'We received your message — Benaiah Jewelry Architects',
      html: emailLayout(
        'Thank you for writing to us',
        `Hello ${inquiry.name},<br /><br />We received your message and will reply within two working days.<br /><br /><em>${inquiry.subject}</em>`,
      ),
      text: `Hello ${inquiry.name}, we received your message and will reply within two working days.`,
    })

    return NextResponse.json({ id: inquiry.id }, { status: 201 })
  } catch (error) {
    console.error('[inquiries] failed to save', error)
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}

export async function GET() {
  const session = await getServerSession(authOptions)

  if (!session || session.user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Not authorised' }, { status: 401 })
  }

  try {
    const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json(inquiries)
  } catch (error) {
    console.error('[inquiries] failed to list', error)
    return NextResponse.json({ error: 'Failed to fetch inquiries' }, { status: 500 })
  }
}
