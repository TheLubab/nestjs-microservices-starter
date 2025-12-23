import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
	const token = request.cookies.get(process.env.AUTH_COOKIE ?? "auth-cookie");

	const { pathname } = request.nextUrl;

	if (pathname === '/') {
		if (token) {
			return NextResponse.redirect(new URL('/user/profile', request.url));
		}
	}

	if (pathname.startsWith('/user')) {
		if (!token) {
			return NextResponse.redirect(new URL('/', request.url));
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		// Exclude API routes, static files, image optimizations, and .png files
		'/((?!api|_next/static|_next/image|.*\\.png$).*)',
	],
};
