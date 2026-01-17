import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { EyeOff } from "lucide-react";

export default function LandingPage() {
    const { getAllTenants } = useAuth();
    const [tenants, setTenants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const fetchTenants = async () => {
            try {
                const res = await getAllTenants();
                if (!mounted) return;

                setTenants(res?.tenants || res || []);
            } catch (err) {
                console.error("Failed to load tenants", err);
                setTenants([]);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        fetchTenants();
        return () => { mounted = false; };
    }, [getAllTenants]);

    return (
        <div>
            {/* HEADER */}
            <header className="absolute inset-x-0 top-0 z-50">
                <nav className="mx-auto flex items-center justify-between p-6 lg:px-8">
                    <div className="flex lg:flex-1">
                        <Link to="/" className="-m-1.5 p-1.5 inline-flex items-center gap-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M2 6h4" />
                                <path d="M2 10h4" />
                                <path d="M2 14h4" />
                                <path d="M2 18h4" />
                                <rect width="16" height="20" x="4" y="2" rx="2" />
                                <path d="M9.5 8h5" />
                                <path d="M9.5 12H16" />
                                <path d="M9.5 16H14" />
                            </svg>
                            <span className="ml-3 font-semibold tracking-tight">
                                Notesly
                            </span>
                        </Link>
                    </div>

                    <div className="flex lg:flex-1 lg:justify-end">
                        <Link to="/login" className="text-sm font-semibold leading-6 text-white hover:text-indigo-300">
                            Log in →
                        </Link>
                    </div>
                </nav>
            </header>

            {/* MAIN */}
            <main className="relative isolate pt-24">
                <div className="mx-auto px-6 lg:px-8">
                    <div className="mx-auto py-20 text-center">
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            Collaborative notes for teams — multi-tenant SaaS
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-gray-300">
                            Secure, role-based note management for companies. Start free —
                            upgrade to Pro anytime.
                        </p>

                        <div className="mt-10 flex justify-center">
                            <Link to="/signup" className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400">
                                Get started
                            </Link>
                        </div>

                        {/* DEMO ACCOUNTS */}
                        <div className="mt-8 text-sm flex flex-col items-start text-left text-gray-300 bg-gray-800/60 border border-gray-700 rounded-xl p-5 shadow-lg">
                            <h3 className="text-base font-semibold text-indigo-400">
                                Demo Accounts
                            </h3>

                            <ul className="mt-3 space-y-2">
                                <li>admin@acme.test</li>
                                <li>user@acme.test</li>
                                <li>admin@globex.test</li>
                                <li>user@globex.test</li>
                            </ul>

                            <p className="mt-4 flex items-center gap-2 text-gray-400">
                                <EyeOff className="h-4 w-4" />
                                Password:
                                <span className="font-mono text-indigo-300">password</span>
                            </p>
                        </div>

                    </div>

                    {/* TENANTS */}
                    {!loading && tenants.length > 0 && (
                        <section className="mx-auto">
                            <h2 className="text-2xl font-semibold">Tenants</h2>

                            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                                {tenants.map((t) => (
                                    <div
                                        key={t._id}
                                        className="rounded-2xl border border-white/6 p-4"
                                    >
                                        <div className="flex">
                                            <h3 className="text-xl font-semibold flex-1">
                                                {t.name}
                                            </h3>

                                            {t.subscription?.plan && (
                                                <span className="text-sm capitalize py-1 px-3 rounded bg-green-500">
                                                    {t.subscription.plan}
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-6">
                                            <Link
                                                to="/signup"
                                                className="rounded-md bg-white/5 px-3 py-2 text-sm font-semibold"
                                            >
                                                Contact Now
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* FEATURES */}
                    <section className="mx-auto mt-12">
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="rounded-2xl bg-white/5 p-6">
                                <h3 className="text-lg font-semibold">
                                    Multi-tenant isolation
                                </h3>
                                <p className="mt-2 text-sm text-gray-300">
                                    Each company has isolated notes and users.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/5 p-6">
                                <h3 className="text-lg font-semibold">
                                    Role-based access
                                </h3>
                                <p className="mt-2 text-sm text-gray-300">
                                    Admins manage users, members create notes.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/5 p-6">
                                <h3 className="text-lg font-semibold">
                                    Subscription gating
                                </h3>
                                <p className="mt-2 text-sm text-gray-300">
                                    Free limited, Pro unlimited.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* FOOTER */}
                <footer className="mt-20 border-t border-white/6 pt-8 pb-12 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} Notesly — Built for multi-tenant teams.
                </footer>
            </main>
        </div>
    );
}
