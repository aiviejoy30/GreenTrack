import { router } from '@inertiajs/react';

type Props = { user: { name: string; role: string } };

export default function Dashboard({ user }: Props) {
    return (
        <main className="min-h-screen bg-green-50 p-6">
            <img src="/images/greentrack-logo.png" alt="GreenTrack" className="w-28" />
            <h1 className="mt-4 text-2xl font-bold text-green-900">Welcome, {user.name}</h1>
            <p className="text-gray-700">Role: {user.role.replace('_', ' ')}</p>
            <button onClick={() => router.post('/logout')}
                className="mt-6 rounded-xl bg-green-800 px-6 py-3 font-semibold text-white">
                Log Out
            </button>
        </main>
    );
}