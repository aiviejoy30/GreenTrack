type Props = {
    name: string;
    role: string;
    stats: Record<string, number>;
    soon: string[];
};

export default function DashboardContent({ name, role, stats, soon }: Props) {
    return (
        <>
            <h1 className="text-2xl font-bold text-green-900">Welcome, {name}</h1>
            <p className="text-gray-600">{role}</p>

            <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
                {Object.entries(stats).map(([label, value]) => (
                    <div key={label} className="rounded-2xl border-l-4 border-green-700 bg-white p-4 shadow-sm">
                        <p className="text-3xl font-bold text-green-900">{value}</p>
                        <p className="text-sm text-gray-600">{label}</p>
                    </div>
                ))}
            </section>

            <section className="mt-6 grid gap-3 sm:grid-cols-2">
                {soon.map((item) => (
                    <div key={item} className="rounded-2xl border border-dashed border-green-300 bg-white p-5">
                        <p className="font-semibold text-green-900">{item}</p>
                        <p className="text-sm text-gray-500">Soon</p>
                    </div>
                ))}
            </section>
        </>
    );
}