import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtectedRoute = 
    pathname === '/' ||
    pathname.startsWith('/checkout') || 
    pathname.startsWith('/admin') || 
    pathname.startsWith('/support') || 
    pathname.startsWith('/order-success') || 
    pathname.startsWith('/api/admin');

  // Allow public assets, Next.js internals, and webhook
  if (
    pathname.startsWith('/_next') ||
    pathname.includes('.') ||
    pathname.startsWith('/api/payment/oxapay/webhook')
  ) {
    return NextResponse.next();
  }

  // Skip for invite pages
  const isPublicPage = 
    pathname === '/invite' ||
    pathname === '/api/invite/validate'; 

  if (isPublicPage) {
    return NextResponse.next();
  }

  // Check if session cookie exists
  const session = request.cookies.get('session_id')?.value;

  if (isProtectedRoute && !session) {
    // Redirect unauthenticated users hitting protected routes to invite gate
    return NextResponse.redirect(new URL('/invite', request.url));
  }

  // Allow proceeding
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
