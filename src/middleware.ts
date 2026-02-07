import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // No server-side authentication redirection in middleware.
  // Client-side components will handle authentication checks.
  return NextResponse.next();
}

export const config = {
  matcher: ['/ctf/:path*', '/auth/:path*'], // Added /auth to matcher to ensure consistent behavior
};