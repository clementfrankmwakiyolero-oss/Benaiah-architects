import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { LayoutDashboard, MessageSquare, Package, LogOut, ExternalLink } from 'lucide-react'
import { authOptions } from '@/lib/auth'

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { href: '/admin/products', label: 'Products', icon: Package },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)

  if (!session) redirect('/login?callbackUrl=/admin')
  if (session.user?.role !== 'ADMIN') redirect('/')

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-lg font-bold text-teal-700">
              Benaiah Admin
            </Link>
            <nav className="flex items-center gap-1">
              {links.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-gray-500 sm:inline">{session.user?.email}</span>
            <Link href="/" className="inline-flex items-center gap-1 text-gray-600 hover:text-teal-700">
              <ExternalLink className="h-4 w-4" /> Store
            </Link>
            <Link href="/api/auth/signout" className="inline-flex items-center gap-1 text-gray-600 hover:text-red-600">
              <LogOut className="h-4 w-4" /> Sign out
            </Link>
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}
