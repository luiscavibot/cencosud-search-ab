'use client';

import { useState, useEffect } from 'react';

interface SearchVariantInfo {
	variant: string;
	source: 'cookie' | 'header' | 'default';
	isCrawler: boolean;
	timestamp: string;
}

export default function SearchVariantTester() {
	const [variantInfo, setVariantInfo] = useState<SearchVariantInfo | null>(
		null
	);
	const [loading, setLoading] = useState(false);

	const fetchVariantInfo = async () => {
		setLoading(true);
		try {
			const response = await fetch('/api/search-variant');
			const data = await response.json();
			setVariantInfo(data);
		} catch (error) {
			console.error('Error fetching variant info:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchVariantInfo();
	}, []);

	const simulateCrawler = async () => {
		setLoading(true);
		try {
			const response = await fetch('/api/search-variant', {
				headers: {
					'x-is-crawler': 'true',
				},
			});
			const data = await response.json();
			setVariantInfo(data);
		} catch (error) {
			console.error('Error simulating crawler:', error);
		} finally {
			setLoading(false);
		}
	};

	const simulateCloudflare = async () => {
		setLoading(true);
		try {
			const response = await fetch('/api/search-variant', {
				headers: {
					'x-search-variant': 'v2',
				},
			});
			const data = await response.json();
			setVariantInfo(data);
		} catch (error) {
			console.error('Error simulating CF header:', error);
		} finally {
			setLoading(false);
		}
	};

	const clearCookies = async () => {
		// Borrar cookie del lado del cliente
		document.cookie =
			'search-variant=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';

		// Refrescar información
		setTimeout(() => {
			fetchVariantInfo();
		}, 100);
	};

	return (
		<div className="w-full max-w-4xl mx-auto p-6">
			<div className="flex items-center justify-between mb-6">
				<h2 className="text-2xl font-bold text-gray-800">
					🔍 Tester de Search Variant
				</h2>
				<div className="flex gap-2">
					<button
						onClick={fetchVariantInfo}
						disabled={loading}
						className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
					>
						{loading ? '⏳ Cargando...' : '🔄 Actualizar'}
					</button>
					<button
						onClick={clearCookies}
						className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
					>
						🗑️ Limpiar Cookies
					</button>
				</div>
			</div>

			{/* Información actual de variante */}
			{variantInfo && (
				<div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-6">
					<h3 className="text-lg font-semibold mb-3 text-gray-800">
						🎯 Variante Actual
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center gap-3">
							<span className="text-3xl">
								{variantInfo.variant === 'v1' ? '🔵' : '🟢'}
							</span>
							<div>
								<div className="font-bold text-xl text-gray-800">
									{variantInfo.variant.toUpperCase()}
								</div>
								<div className="text-sm text-gray-600">
									Fuente: {variantInfo.source}
								</div>
							</div>
						</div>
						<div className="space-y-2">
							<div className="flex items-center gap-2">
								<span className="text-sm font-medium text-gray-600">
									Es Crawler:
								</span>
								<span
									className={`px-2 py-1 rounded text-xs font-medium ${
										variantInfo.isCrawler
											? 'bg-yellow-100 text-yellow-800'
											: 'bg-green-100 text-green-800'
									}`}
								>
									{variantInfo.isCrawler ? '🤖 SÍ' : '👤 NO'}
								</span>
							</div>
							<div className="text-xs text-gray-500">
								Última actualización:{' '}
								{new Date(
									variantInfo.timestamp
								).toLocaleString()}
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Botones de simulación */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
				<div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
					<h4 className="font-semibold text-gray-800 mb-2">
						🤖 Simular Crawler
					</h4>
					<p className="text-sm text-gray-600 mb-3">
						Envía el header{' '}
						<code className="bg-gray-100 px-1 rounded">
							x-is-crawler: true
						</code>
					</p>
					<button
						onClick={simulateCrawler}
						disabled={loading}
						className="w-full px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 disabled:opacity-50 transition-colors"
					>
						Probar como Crawler
					</button>
				</div>

				<div className="bg-green-50 border border-green-200 rounded-lg p-4">
					<h4 className="font-semibold text-gray-800 mb-2">
						☁️ Simular Cloudflare
					</h4>
					<p className="text-sm text-gray-600 mb-3">
						Envía el header{' '}
						<code className="bg-gray-100 px-1 rounded">
							x-search-variant: v2
						</code>
					</p>
					<button
						onClick={simulateCloudflare}
						disabled={loading}
						className="w-full px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:opacity-50 transition-colors"
					>
						Probar Variante V2
					</button>
				</div>
			</div>

			{/* Explicación */}
			<div className="bg-gray-50 rounded-lg p-4">
				<h4 className="font-semibold text-gray-800 mb-2">
					📋 Cómo funciona
				</h4>
				<ul className="text-sm text-gray-600 space-y-1">
					<li>
						• <strong>V1 (Azul):</strong> Variante por defecto o
						para crawlers
					</li>
					<li>
						• <strong>V2 (Verde):</strong> Variante alternativa
						desde Cloudflare
					</li>
					<li>
						• <strong>Cookie:</strong> Se guarda por 1 año una vez
						asignada
					</li>
					<li>
						• <strong>Crawlers:</strong> Siempre reciben V1 para SEO
						consistente
					</li>
					<li>
						• <strong>Headers:</strong> Cloudflare puede forzar una
						variante específica
					</li>
				</ul>
			</div>

			{!variantInfo && !loading && (
				<div className="text-center py-8">
					<p className="text-gray-500">
						Haz clic en "Actualizar" para ver la información de la
						variante
					</p>
				</div>
			)}
		</div>
	);
}
