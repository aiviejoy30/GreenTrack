import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Props = { barangays: { id: number; name: string }[] };

const input =
    'w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-200';

const fields = [
    ['name', 'Full Name', 'text'],
    ['email', 'Email Address', 'email'],
    ['contact_number', 'Contact Number (09XXXXXXXXX)', 'tel'],
    ['password', 'Password (at least 8 characters)', 'password'],
    ['password_confirmation', 'Confirm Password', 'password'],
] as const;

export default function Register({ barangays }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        contact_number: '',
        barangay_id: '',
        password: '',
        password_confirmation: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/register');
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-sky-100 via-green-50 to-green-200 p-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
                <img src="/images/greentrack-logo.png" alt="GreenTrack" className="mx-auto w-32" />
                <h1 className="my-4 text-center text-xl font-bold text-green-900">Volunteer Registration</h1>

                <form onSubmit={submit} className="space-y-4">
                    {fields.map(([key, label, type]) => (
                        <label key={key} className="block">
                            <span className="mb-1 block text-sm font-medium">{label}</span>
                            <input type={type} required className={input}
                                value={data[key]} onChange={(e) => setData(key, e.target.value)} />
                            {key !== 'password_confirmation' && errors[key] && (
                                <span role="alert" className="text-sm text-red-700">{errors[key]}</span>
                            )}
                        </label>
                    ))}

                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">Barangay</span>
                        <select required className={input} value={data.barangay_id}
                            onChange={(e) => setData('barangay_id', e.target.value)}>
                            <option value="">Select barangay</option>
                            {barangays.map((b) => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>
                        {errors.barangay_id && (
                            <span role="alert" className="text-sm text-red-700">{errors.barangay_id}</span>
                        )}
                    </label>

                    <button type="submit" disabled={processing}
                        className="w-full rounded-xl bg-green-800 py-3 font-semibold text-white disabled:opacity-60">
                        {processing ? 'Submitting…' : 'Register'}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm">
                    <Link href="/login" className="text-green-800 underline">Back to Log In</Link>
                </p>
            </div>
        </main>
    );
}