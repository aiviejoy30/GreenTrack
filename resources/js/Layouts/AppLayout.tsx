import { Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

export type User = { name: string; role: string };

const menu = [
    { label: 'Dashboard', href: '/dashboard', roles: ['super_admin', 'admin', 'volunteer'] },
    { label: 'Admin Accounts', href: '/admins', roles: ['super_admin'] },
];

export default function AppLayout({ user, children }: { user: User; children: ReactNode }) {
    const { url } = usePage();

    return (
        <div className="min-h-screen bg-green-50 md:flex">
            <aside className="bg-green-900 p-4 text-white md:w-64 md:shrink-0">
                <div className="inline-block rounded-xl bg-white p-2">
                    <img src="/images/greentrack-logo.png" alt="GreenTrack" className="w-20 md:w-44" />
                </div>
                <nav className="mt-4 flex flex-wrap gap-2 md:flex-col">
                    {menu.filter((m) => m.roles.includes(user.role)).map((m) => (
                        <Link key={m.href} href={m.href}
                            className={`rounded-lg px-4 py-3 font-medium ${url.startsWith(m.href) ? 'bg-green-700' : 'hover:bg-green-800'}`}>
                            {m.label}
                        </Link>
                    ))}
                    <button onClick={() => router.post('/logout')}
                        className="rounded-lg border border-white/40 px-4 py-3 md:mt-6">
                        Log Out
                    </button>
                </nav>
            </aside>
            <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
        </div>
    );
}