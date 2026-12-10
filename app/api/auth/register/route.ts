import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { registerSchema } from '@/lib/validations/auth'
import { emailLayout, sendEmail } from '@/lib/mail'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    // The register form checks both fields already; accept a payload with one
    // password and treat it as confirmed.
    const parsed = registerSchema.safeParse({
      ...body,
      confirmPassword: body.confirmPassword ?? body.password,
    })

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Please check your details.' },
        { status: 400 },
      )
    }

    const { name, email, password } = parsed.data
    const normalisedEmail = email.trim().toLowerCase()

    const existing = await prisma.user.findUnique({ where: { email: normalisedEmail } })
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this e-mail already exists.' },
        { status: 409 },
      )
    }

    const user = await prisma.user.create({
      data: {
        name,
        email: normalisedEmail,
        password: await bcrypt.hash(password, 12),
      },
    })

    // A mail failure must not block the account: the user can sign in already.
    void sendEmail({
      to: user.email as string,
      subject: 'Welcome to Benaiah Jewelry Architects',
      html: emailLayout(
        'Your account is ready',
        `Hello ${name},<br /><br />Thank you for joining Benaiah. You can now sign in to track inquiries and book workshops.<br /><br />The atelier, Gateway Mall, Area 47, Lilongwe.`,
      ),
      text: `Hello ${name}, your Benaiah account is ready. Sign in to track inquiries and book workshops.`,
    })

    void sendEmail({
      to: process.env.ADMIN_EMAIL || 'admin@benaiahjewelry.com',
      subject: 'New customer registered',
      html: emailLayout('New customer', `${name} · ${normalisedEmail} created an account.`),
      text: `${name} (${normalisedEmail}) created an account.`,
    })

    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 })
  } catch (error) {
    console.error('[register] failed', error)
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 })
  }
}
