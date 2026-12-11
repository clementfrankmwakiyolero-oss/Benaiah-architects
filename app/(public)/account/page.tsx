import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { Calendar, MessageSquare, Phone } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import SignOutButton from '@/components/auth/sign-out-button'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'My account — Benaiah Jewelry Architects',
}

const statusStyles: Record<string, string> = {
  NEW: 'bg-blue-50 text-blue-700',
  IN_PROGRESS: 'bg-amber-50 text-amber-700',
  RESOLVED: 'bg-green-50 text-green-700',
  CLOSED: 'bg-gray-100 text-gray-600',
}

export default async function AccountPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    redirect('/login?callbackUrl=/account')
  }

  const inquiries = await prisma.inquiry.findMany({
    where: { email: session.user.email },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-teal-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">
            {session.user.name ? `Welcome, ${session.user.name}` : 'My account'}
          </h1>
          <p className="text-white/90">{session.user.email}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Your messages</h2>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex bg-teal-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-800 transition"
            >
              Send a message
            </Link>
            <SignOutButton className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-semibold hover:bg-white transition" />
          </div>
        </div>

        {inquiries.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
            <MessageSquare className="h-14 w-14 text-teal-700/40 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No messages yet</h3>
            <p className="text-gray-600">
              Messages and order requests you send appear here, with their status.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {inquiries.map((inquiry) => (
              <li key={inquiry.id} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-gray-900">{inquiry.subject}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      statusStyles[inquiry.status] ?? 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {inquiry.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-gray-700">{inquiry.message}</p>
                <div className="mt-4 flex flex-wrap gap-4 border-t pt-4 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {inquiry.createdAt.toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  {inquiry.phone ? (
                    <span className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {inquiry.phone}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
