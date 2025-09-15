import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
	// Obtener la cookie actual
	const existingVariant = request.cookies.get('search-variant')?.value;

	// Obtener headers relevantes
	const fromCF = request.headers.get('x-search-variant');
	const isCrawler = request.headers.get('x-is-crawler') === 'true';

	// Determinar la variante actual y su fuente
	let variant = 'v1';
	let source = 'default';

	if (existingVariant) {
		variant = decodeURIComponent(existingVariant);
		source = 'cookie';
	} else if (isCrawler) {
		variant = 'v1';
		source = 'crawler-default';
	} else if (fromCF) {
		variant = fromCF;
		source = 'header';
	}

	return NextResponse.json({
		variant,
		source,
		isCrawler,
		timestamp: new Date().toISOString(),
		headers: {
			'x-search-variant': fromCF || null,
			'x-is-crawler': request.headers.get('x-is-crawler') || null,
		},
		cookieExists: !!existingVariant,
	});
}
