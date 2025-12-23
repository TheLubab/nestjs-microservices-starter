'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { GET_USER_PROFILE_URL, PUT_USER_PROFILE_URL } from '@/app/env';

export default function Dashboard() {
	const [user, setUser] = useState<any>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState({ firstName: '', lastName: '' });
	const router = useRouter();

	useEffect(() => {
		fetch(GET_USER_PROFILE_URL, { credentials: 'include' })
			.then((res) => res.status === 401 ? router.push('/') : res.json())
			.then((data) => {
				if (!data) return;
				setUser(data);
				setFormData({ firstName: data.firstName || '', lastName: data.lastName || '' });
			});
	}, [router]);

	const handleUpdate = async (e: React.FormEvent) => {
		e.preventDefault();
		await fetch(PUT_USER_PROFILE_URL, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			credentials: 'include',
			body: JSON.stringify(formData),
		});
		setUser({ ...user, ...formData });
		setIsEditing(false);
	};

	if (!user) return null;

	return (
		<div className="min-h-screen bg-gray-900 text-white p-10 flex flex-col items-center">
			<div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center w-full max-w-md">
				<img src={user.picture} alt="Profile" className="w-24 h-24 rounded-full mx-auto mb-4" />

				{!isEditing ? (
					<>
						<h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
						<p className="text-gray-400 mb-6">{user.email}</p>
						<div className='flex flex-col gap-3'>
							<button
								onClick={() => setIsEditing(true)}
								className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
							>
								Edit Profile
							</button>
							<a
								href="http://localhost:4001/auth/logout"
								className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
							>
								Logout
							</a>
						</div>
					</>
				) : (
					<form onSubmit={handleUpdate} className="flex flex-col gap-3 text-left">
						<div>
							<label className="block text-sm text-gray-400">First Name</label>
							<input
								className="w-full bg-gray-700 rounded p-2 text-white"
								value={formData.firstName}
								onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
							/>
						</div>
						<div>
							<label className="block text-sm text-gray-400">Last Name</label>
							<input
								className="w-full bg-gray-700 rounded p-2 text-white"
								value={formData.lastName}
								onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
							/>
						</div>
						<div className="flex gap-2 mt-4">
							<button type="submit" className="flex-1 bg-green-600 py-2 rounded">Save</button>
							<button onClick={() => setIsEditing(false)} className="flex-1 bg-gray-600 py-2 rounded">Cancel</button>
						</div>
					</form>
				)}
			</div>
		</div>
	);
}
