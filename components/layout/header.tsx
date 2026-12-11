'use client'

import { useState, useEffect } from 'react'
import { Search, ShoppingCart, User, Menu, X, Sun, Moon, Gem } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-provider'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const { count } = useCart()
  const { data: session } = useSession()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Store', href: '/products' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Gemstone Guide', href: '/gemstone-guide' },
  ]

  const accountHref = session ? (session.user?.role === 'ADMIN' ? '/admin' : '/account') : '/login'

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" aria-label="Benaiah Jewelry — Home" className="flex items-center">
            {!logoError ? (
              <Image
                src="/images/Benaiah Jewelry Architects .png"
                alt="Benaiah Jewelry"
                width={300}
                height={73}
                priority
                className="h-14 w-auto"
                onError={() => setLogoError(true)}
              />
            ) : (
              // Fallback if the logo file is missing: gem icon + wordmark
              <span className="flex items-center gap-2">
                <Gem className="h-7 w-7 text-teal-700" />
                <span className="text-xl font-bold text-teal-700">Benaiah Jewelry</span>
              </span>
            )}
          </Link>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form action="/products" method="get" role="search" className="relative w-full">
              <input
                type="search"
                name="q"
                placeholder="Search for jewelry, gemstones, or collections..."
                aria-label="Search products"
                className="w-full px-4 py-2 pl-10 rounded-full border border-gray-200 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
            </form>
          </div>

          <div className="flex items-center gap-2">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            )}

            <Link
              href="/cart"
              aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {count > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-500 px-1 text-[0.65rem] font-bold text-white">
                  {count}
                </span>
              ) : null}
            </Link>

            <Link
              href={accountHref}
              aria-label={session ? 'Your account' : 'Sign in'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <User className="h-5 w-5" />
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        <nav className="hidden md:flex justify-center gap-8 pb-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-teal-700 font-semibold hover:text-gold-500 transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2 animate-fade-in">
            <form action="/products" method="get" role="search" className="relative">
              <input
                type="search"
                name="q"
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full px-4 py-2 pl-10 rounded-full border border-gray-200 focus:outline-none focus:border-gold-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
            </form>
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-teal-700 font-semibold py-2 px-4 rounded-lg hover:bg-teal-50 transition"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href={accountHref}
              className="text-teal-700 font-semibold py-2 px-4 rounded-lg hover:bg-teal-50 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {session ? 'My account' : 'Sign in'}
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}