import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';

const input =
    'w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-200';

export default function Login({ status }: { status?: string }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
    });
    const [show, setShow] = useState(false);

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/login', { onFinish: () => reset('password') });
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-sky-100 via-green-50 to-green-200 p-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
                <h1 className="sr-only">GreenTrack login</h1>
                <img src="/images/greentrack-logo.png" alt="GreenTrack" className="mx-auto w-44" />
                <p className="mb-6 mt-2 text-center text-sm text-green-900">
                    Tree Planting Management and Monitoring System
                </p>

                {status && (
                    <p className="mb-4 rounded-xl bg-green-100 p-3 text-sm text-green-900">{status}</p>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">Email Address</span>
                        <input type="email" required autoComplete="username" className={input}
                            value={data.email} onChange={(e) => setData('email', e.target.value)} />
                    </label>

                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">Password</span>
                        <input type={show ? 'text' : 'password'} required autoComplete="current-password" className={input}
                            value={data.password} onChange={(e) => setData('password', e.target.value)} />
                    </label>

                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={show} onChange={() => setShow(!show)} />
                        Show password
                    </label>

                    {errors.email && <p role="alert" className="text-sm text-red-700">{errors.email}</p>}

                    <button type="submit" disabled={processing}
                        className="w-full rounded-xl bg-green-800 py-3 font-semibold text-white hover:bg-green-900 disabled:opacity-60">
                        {processing ? 'Logging in…' : 'Log In'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Want to volunteer?{' '}
                    <Link href="/register" className="font-semibold text-green-800 underline">
                        Register here
                    </Link>
                </p>
            </div>
        </main>
    );
}