import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
	// Capturar todas las cabeceras
	const headers: Record<string, string> = {};
	request.headers.forEach((value, key) => {
		headers[key] = value;
	});

	// Capturar todas las cookies
	const cookies: Record<string, string> = {};
	request.cookies.getAll().forEach((cookie) => {
		cookies[cookie.name] = cookie.value;
	});

	// Log en consola del servidor
	console.log('🔍 REQUEST INFO:');
	console.log('URL:', request.url);
	console.log('Method:', request.method);
	console.log('📋 Headers:', JSON.stringify(headers, null, 2));
	console.log('🍪 Cookies:', JSON.stringify(cookies, null, 2));
	console.log('-------------------');

	// Continuar con la respuesta normal
	const response = NextResponse.next();

	// Añadir headers personalizados con la información capturada
	response.headers.set('x-debug-headers', JSON.stringify(headers));
	response.headers.set('x-debug-cookies', JSON.stringify(cookies));

	return response;
}

// Configurar en qué rutas se ejecuta el middleware
export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - api (API routes)
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 */
		'/((?!api|_next/static|_next/image|favicon.ico).*)',
	],
};
