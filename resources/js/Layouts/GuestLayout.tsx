import type { ReactNode } from 'react';

export default function GuestLayout({ children }: { children: ReactNode }) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-sky-100 via-green-50 to-green-200 p-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
                <img src="/images/greentrack-logo.png" alt="GreenTrack" className="mx-auto w-40" />
                {children}
            </div>
        </main>
    );
}