'use client';

import { useState, useEffect } from 'react';

interface RequestInfo {
	url: string;
	method: string;
	headers: Record<string, string>;
	cookies: Record<string, string>;
	timestamp: string;
}

export default function RequestDebugger() {
	const [requestInfo, setRequestInfo] = useState<RequestInfo | null>(null);
	const [loading, setLoading] = useState(false);

	const fetchRequestInfo = async () => {
		setLoading(true);
		try {
			const response = await fetch('/api/debug');
			const data = await response.json();
			setRequestInfo(data);
		} catch (error) {
			console.error('Error fetching request info:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchRequestInfo();
	}, []);

	const formatJson = (obj: Record<string, string>) => {
		return Object.entries(obj).map(([key, value]) => (
			<div
				key={key}
				className="flex flex-col sm:flex-row gap-2 py-1 border-b border-gray-100"
			>
				<span className="font-semibold text-blue-600 min-w-[140px]">
					{key}:
				</span>
				<span className="text-gray-700 break-all">{value}</span>
			</div>
		));
	};

	return (
		<div className="w-full max-w-4xl mx-auto p-6">
			<div className="flex items-center justify-between mb-6">
				<h2 className="text-2xl font-bold text-gray-800">
					🔍 Debug de Request
				</h2>
				<button
					onClick={fetchRequestInfo}
					disabled={loading}
					className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
				>
					{loading ? '⏳ Cargando...' : '🔄 Actualizar'}
				</button>
			</div>

			{requestInfo && (
				<div className="space-y-6">
					{/* Información básica */}
					<div className="bg-gray-50 rounded-lg p-4">
						<h3 className="text-lg font-semibold mb-3 text-gray-800">
							📊 Información General
						</h3>
						<div className="space-y-2">
							<div className="flex flex-col sm:flex-row gap-2">
								<span className="font-semibold text-blue-600 min-w-[100px]">
									URL:
								</span>
								<span className="text-gray-700 break-all">
									{requestInfo.url}
								</span>
							</div>
							<div className="flex flex-col sm:flex-row gap-2">
								<span className="font-semibold text-blue-600 min-w-[100px]">
									Método:
								</span>
								<span className="text-gray-700">
									{requestInfo.method}
								</span>
							</div>
							<div className="flex flex-col sm:flex-row gap-2">
								<span className="font-semibold text-blue-600 min-w-[100px]">
									Timestamp:
								</span>
								<span className="text-gray-700">
									{new Date(
										requestInfo.timestamp
									).toLocaleString()}
								</span>
							</div>
						</div>
					</div>

					{/* Headers */}
					<div className="bg-green-50 rounded-lg p-4">
						<h3 className="text-lg font-semibold mb-3 text-gray-800">
							📋 Headers (
							{Object.keys(requestInfo.headers).length})
						</h3>
						<div className="space-y-1 max-h-96 overflow-y-auto">
							{Object.keys(requestInfo.headers).length > 0 ? (
								formatJson(requestInfo.headers)
							) : (
								<p className="text-gray-500 italic">
									No hay headers disponibles
								</p>
							)}
						</div>
					</div>

					{/* Cookies */}
					<div className="bg-orange-50 rounded-lg p-4">
						<h3 className="text-lg font-semibold mb-3 text-gray-800">
							🍪 Cookies (
							{Object.keys(requestInfo.cookies).length})
						</h3>
						<div className="space-y-1">
							{Object.keys(requestInfo.cookies).length > 0 ? (
								formatJson(requestInfo.cookies)
							) : (
								<p className="text-gray-500 italic">
									No hay cookies disponibles
								</p>
							)}
						</div>
					</div>
				</div>
			)}

			{!requestInfo && !loading && (
				<div className="text-center py-8">
					<p className="text-gray-500">
						Haz clic en "Actualizar" para ver la información del
						request
					</p>
				</div>
			)}
		</div>
	);
}
