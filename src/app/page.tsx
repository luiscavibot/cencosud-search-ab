import Image from 'next/image';
import RequestDebugger from '../components/RequestDebugger';
import CookieTester from '../components/CookieTester';

export default function Home() {
	return (
		<div className="font-sans min-h-screen p-4 pb-20 gap-8">
			<header className="flex justify-center items-center py-8">
				<Image
					className="dark:invert"
					src="/next.svg"
					alt="Next.js logo"
					width={180}
					height={38}
					priority
				/>
			</header>

			<main className="w-full">
				<CookieTester />
				<RequestDebugger />
			</main>
		</div>
	);
}
