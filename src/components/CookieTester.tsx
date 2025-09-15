'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CookieTester() {
	const [cookieName, setCookieName] = useState('test-cookie');
	const [cookieValue, setCookieValue] = useState('test-value');
	const router = useRouter();

	const setCookie = () => {
		document.cookie = `${cookieName}=${cookieValue}; path=/; max-age=3600`;
		alert(`Cookie "${cookieName}" establecida con valor "${cookieValue}"`);
		router.refresh();
	};

	const clearCookies = () => {
		// Obtener todas las cookies
		const cookies = document.cookie.split(';');

		// Eliminar cada cookie
		cookies.forEach((cookie) => {
			const eqPos = cookie.indexOf('=');
			const name =
				eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
			if (name) {
				document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
			}
		});

		alert('Todas las cookies han sido eliminadas');
		router.refresh();
	};

	return (
		<div className="w-full max-w-2xl mx-auto p-6 bg-yellow-50 rounded-lg mb-6">
			<h2 className="text-xl font-bold mb-4 text-gray-800">
				🍪 Prueba de Cookies
			</h2>

			<div className="space-y-4">
				<div className="flex flex-col sm:flex-row gap-4">
					<div className="flex-1">
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Nombre de la cookie:
						</label>
						<input
							type="text"
							value={cookieName}
							onChange={(e) => setCookieName(e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							placeholder="Nombre de la cookie"
						/>
					</div>

					<div className="flex-1">
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Valor de la cookie:
						</label>
						<input
							type="text"
							value={cookieValue}
							onChange={(e) => setCookieValue(e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							placeholder="Valor de la cookie"
						/>
					</div>
				</div>

				<div className="flex gap-4">
					<button
						onClick={setCookie}
						className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
					>
						🍪 Establecer Cookie
					</button>

					<button
						onClick={clearCookies}
						className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
					>
						🗑️ Limpiar Todas las Cookies
					</button>
				</div>
			</div>
		</div>
	);
}
