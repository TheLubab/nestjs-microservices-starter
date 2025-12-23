"use client";

import { LOGIN_WITH_GOOGLE_URL } from './env';

export default function Home() {

	const handleLogin = () => {
		window.location.href = LOGIN_WITH_GOOGLE_URL;
	};

	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white p-4">

			<p className="text-lg text-center text-gray-400 max-w-lg mx-auto">
				A demonstration of a Distributed Microservices Architecture using NestJS, Redis, and Next.js.
			</p>

			<button
				onClick={handleLogin}
				className="mt-6 group cursor-pointer relative inline-flex items-center justify-center gap-3 px-6 py-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-full shadow-sm transition-all duration-200 hover:shadow-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
			>
				<svg
					width={800}
					height={800}
					viewBox="0 0 32 32"
					xmlns="http://www.w3.org/2000/svg"
					className="w-5 h-5 mr-3"
				>
					<path
						d="M23.75 16A7.7446 7.7446 0 0 1 8.7177 18.6259L4.2849 22.1721A13.244 13.244 0 0 0 29.25 16"
						fill="#00ac47"
					/>
					<path
						d="M23.75 16a7.7387 7.7387 0 0 1-3.2516 6.2987l4.3824 3.5059A13.2042 13.2042 0 0 0 29.25 16"
						fill="#4285f4"
					/>
					<path
						d="M8.25 16a7.698 7.698 0 0 1 .4677-2.6259L4.2849 9.8279a13.177 13.177 0 0 0 0 12.3442l4.4328-3.5462A7.698 7.698 0 0 1 8.25 16Z"
						fill="#ffba00"
					/>
					<path
						d="M16 8.25a7.699 7.699 0 0 1 4.558 1.4958l4.06-3.7893A13.2152 13.2152 0 0 0 4.2849 9.8279l4.4328 3.5462A7.756 7.756 0 0 1 16 8.25Z"
						fill="#ea4435"
					/>
					<path
						d="M29.25 15v1L27 19.5H16.5V14h11.75a1 1 0 0 1 1 1Z"
						fill="#4285f4"
					/>
				</svg>
				Sign in with Google
			</button>

		</div>
	);
}
