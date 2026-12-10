import Link from 'next/link'
import { Users, ShoppingBag, MessageSquare, Package } from 'lucide-react'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

function statusClass(status: string) {
  if (status === 'NEW') return 'bg-blue-100 text-blue-700'
  if (status === 'IN_PROGRESS') return 'bg-yellow-100 text-yellow-700'
  if (status === 'RESOLVED') return 'bg-green-100 text-green-700'
  return 'bg-gray-100 text-gray-600'
}

export default async function AdminDashboardPage() {
  const [products, inquiries, newInquiries, customers, recent] = await Promise.all([
    prisma.product.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: 'NEW' } }),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
  ])

  const stats = [
    { label: 'Total Products', value: String(products), icon: ShoppingBag, change: 'In store' },
    { label: 'Total Inquiries', value: String(inquiries), icon: MessageSquare, change: `${newInquiries} new` },
    { label: 'Registered Users', value: String(customers), icon: Users, change: 'Customers' },
    { label: 'New Messages', value: String(newInquiries), icon: Package, change: 'Waiting reply' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Live figures from your store and messages.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-teal-700/10 rounded-xl flex items-center justify-center">
                  <Icon className="h-6 w-6 text-teal-700" />
                </div>
                <span className="text-gray-500 text-sm font-semibold">{stat.change}</span>
              </div>
              <h3 className="text-gray-500 text-sm">{stat.label}</h3>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-sm font-medium text-teal-700 hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {recent.map((inquiry) => (
                <tr key={inquiry.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">{inquiry.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{inquiry.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{inquiry.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass(inquiry.status)}`}>
                      {inquiry.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {inquiry.createdAt.toISOString().slice(0, 10)}
                  </td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    No messages yet. New contact and order messages appear here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
