import { NextResponse, type NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

/**
 * The admin area is for signed-in administrators only.
 * Visitors are sent to the existing sign-in page and returned afterwards.
 */
export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })

  if (!token || token.role !== 'ADMIN') {
    const signIn = new URL('/login', request.url)
    signIn.searchParams.set('callbackUrl', request.nextUrl.pathname)
    return NextResponse.redirect(signIn)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
