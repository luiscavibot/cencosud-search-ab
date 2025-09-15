import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
	// ===============================================
	// 1. FUNCIONALIDAD DE DEBUG (middleware original)
	// ===============================================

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

	// ===============================================
	// 2. FUNCIONALIDAD DE SEARCH VARIANT (nuevo middleware)
	// ===============================================

	const response = NextResponse.next();

	// Verificar si ya existe la cookie search-variant
	const existingVariant = request.cookies.get('search-variant')?.value;

	if (!existingVariant) {
		console.log(
			'🔍 SEARCH VARIANT: No existe cookie, asignando variante...'
		);

		const fromCF = request.headers.get('x-search-variant');
		const isCrawler = request.headers.get('x-is-crawler') === 'true';

		// Determinar la variante: usar la del header o v1 por defecto
		const variant = fromCF || 'v1';

		console.log(`🎯 SEARCH VARIANT: Asignando variante "${variant}"`);
		console.log(`   - Es crawler: ${isCrawler}`);
		console.log(`   - Header CF: ${fromCF || 'No presente'}`);

		// Establecer la cookie con la variante
		response.cookies.set({
			name: 'search-variant',
			value: encodeURIComponent(variant),
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
			// No se especifica maxAge para que sea cookie de sesión
		});

		// Si necesitas que el server "vea" la cookie en este mismo request:
		// return NextResponse.redirect(request.nextUrl, 307);
	} else {
		console.log(
			`✅ SEARCH VARIANT: Cookie existente = "${decodeURIComponent(
				existingVariant
			)}"`
		);
	}

	// Añadir headers personalizados con la información capturada (funcionalidad original)
	response.headers.set('x-debug-headers', JSON.stringify(headers));
	response.headers.set('x-debug-cookies', JSON.stringify(cookies));

	// Añadir header con la variante actual para debugging
	const currentVariant =
		existingVariant || request.headers.get('x-search-variant') || 'v1';
	response.headers.set('x-current-search-variant', currentVariant);

	console.log('-------------------');
	return response;
}

// Configurar en qué rutas se ejecuta el middleware
export const config = {
	// Evita archivos estáticos para no tocar _next/static, imágenes, etc.
	matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
