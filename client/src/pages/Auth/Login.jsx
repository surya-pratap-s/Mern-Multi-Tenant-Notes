import { useState, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn, Notebook } from "lucide-react";

export default function Login() {
    const navigate = useNavigate();
    const { login, loading } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = useCallback(
        async (e) => {
            e.preventDefault();
            if (loading) return;

            const success = await login(email.trim(), password);
            if (success) navigate("/");
        },
        [email, password, login, navigate, loading]
    );

    return (
        <div className="relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <div className="relative flex h-screen flex-col">
                {/* Header */}
                <header className="flex justify-between bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-3">
                    <Link to="/" className="inline-flex items-center gap-2">
                        <Notebook className="text-blue-500" />
                        <span className="font-bold text-2xl text-white">Notesly</span>
                    </Link>
                </header>

                {/* Content */}
                <main className="flex flex-1 items-center justify-center px-4">
                    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-xl border border-white/10">
                        <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10">
                            <LogIn className="w-6 h-6 text-blue-400" />
                            <h2 className="text-xl font-semibold text-white">
                                Login Admin & Tenant
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            {/* Email */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-1">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    required
                                    disabled={loading}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-white focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                    placeholder="Enter your email"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex justify-between mb-1">
                                    <label className="text-sm text-gray-300">Password</label>
                                    <Link
                                        to="/forgot-password"
                                        className="text-sm text-purple-400 hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        disabled={loading}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 pr-12 text-white focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showPassword ? <Eye/> : <EyeOff/>}
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-50"
                            >
                                {loading ? "Signing in..." : "Sign in"}
                            </button>
                        </form>
                    </div>
                </main>

                {/* Footer */}
                <footer className="text-center py-4 text-sm text-gray-400">
                    Create new account?{" "}
                    <button
                        onClick={() => navigate("/signup")}
                        className="text-purple-400 hover:underline"
                    >
                        Sign up
                    </button>
                </footer>
            </div>
        </div>
    );
}
