// Middleware do Next.js
// Para autenticação, redirecionamentos, etc.

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Lógica do middleware
  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
