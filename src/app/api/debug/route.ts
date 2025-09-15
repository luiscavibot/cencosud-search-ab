import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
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

	return NextResponse.json({
		url: request.url,
		method: request.method,
		headers,
		cookies,
		timestamp: new Date().toISOString(),
	});
}
