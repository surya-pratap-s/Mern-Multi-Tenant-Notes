import { useState } from "react";
import { Gift, UserPlus, Shield, Eye, EyeOff, Notebook, Circle } from "lucide-react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/api";

export default function Register() {
    const navigate = useNavigate();
    const [isChecked, setIsChecked] = useState(false);
    const [loading, setLoading] = useState(false);

    const [showAdminPassword, setShowAdminPassword] = useState(false);
    const [showMemberPassword, setShowMemberPassword] = useState(false);

    const [form, setForm] = useState({
        tenantName: "",
        tenantSlug: "",
        name: "",
        email: "",
        password: "",
    });

    const [memberForm, setMemberForm] = useState({
        name: "",
        email: "",
        password: "",
        referralCode: "",
    });

    const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleMemberChange = (e) => setMemberForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    /* ---------------- ADMIN SUBMIT ---------------- */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);
        try {
            await API.post("/auth/register", {
                ...form,
                email: form.email.trim(),
                tenantSlug: form.tenantSlug.toLowerCase(),
            });
            toast.success("Tenant created. Login now!");
            navigate("/login");
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    /* ---------------- MEMBER SUBMIT ---------------- */
    const handleMemberSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);
        try {
            await API.post("/invitations/member", {
                ...memberForm,
                email: memberForm.email.trim(),
            });
            toast.success("Registered successfully! Login now!");
            navigate("/login");
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <div className="relative flex h-screen flex-col overflow-auto">
                <div className="flex justify-between bg-white/5 backdrop-blur-xl border border-white/10 px-2 md:px-4 py-2 md:py-4 mb-2">
                    <Link to="/" className="inline-flex items-center gap-2 text-2xl">
                        <Notebook className="text-blue-500" />
                        <span className="font-bold text-2xl tracking-tight bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
                            Notesly
                        </span>
                    </Link>

                    <label className="inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => setIsChecked(!isChecked)}
                            className="sr-only peer"
                        />
                        <div className="relative w-11 h-6 bg-gray-700 rounded-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition peer-checked:after:translate-x-full" />
                        <span className="ms-3 text-sm text-gray-300">
                            {isChecked ? "Admin" : "Member"}
                        </span>
                    </label>
                </div>

                {/* ---------------- ADMIN FORM ---------------- */}
                {isChecked && (
                    <form onSubmit={handleSubmit} className="sm:mx-auto sm:w-full sm:max-w-md px-2">
                        <div className="relative bg-white/5 backdrop-blur-xl rounded border border-white/10">
                            <div className="flex items-center gap-3 px-3 py-2">
                                <Shield className="w-6 h-6 text-blue-400" />
                                <h2 className="text-xl font-semibold text-white">Register Admin & Tenant</h2>
                            </div>

                            <div className="p-4 md:p-8 space-y-4">
                                {["tenantName", "tenantSlug", "name", "email"].map((field) => (
                                    <input
                                        key={field}
                                        name={field}
                                        required
                                        disabled={loading}
                                        value={form[field]}
                                        onChange={handleChange}
                                        placeholder={field}
                                        className="block w-full rounded bg-white/5 border border-white/10 px-4 py-3 text-white text-xs"
                                    />
                                ))}

                                <div className="relative">
                                    <input
                                        type={showAdminPassword ? "text" : "password"}
                                        name="password"
                                        required
                                        disabled={loading}
                                        value={form.password}
                                        onChange={handleChange}
                                        className="block w-full rounded bg-white/5 border border-white/10 px-4 py-3 pr-12 text-white text-xs"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showAdminPassword ? <Eye /> : <EyeOff />}
                                    </button>
                                </div>

                                <button disabled={loading} className="w-full rounded-xl bg-linear-to-r from-purple-500 to-blue-500 px-4 py-3 text-white">
                                    {loading ? <span className="flex justify-center gap-2"><Circle /> Creating...</span> : "Sign Up"}
                                </button>
                            </div>
                        </div>
                    </form>
                )}

                {/* ---------------- MEMBER FORM ---------------- */}
                {!isChecked && (
                    <form onSubmit={handleMemberSubmit} className="sm:mx-auto sm:w-full sm:max-w-md px-2">
                        <div className="relative bg-white/5 backdrop-blur-xl rounded border border-white/10">
                            <div className="flex items-center gap-3 px-3 py-2">
                                <UserPlus className="w-6 h-6 text-blue-400" />
                                <h2 className="text-xl font-semibold text-white">Register with Invite</h2>
                            </div>

                            <div className="p-4 md:p-8 space-y-4">
                                {["name", "email", "referralCode"].map((field) => (
                                    <input
                                        key={field}
                                        name={field}
                                        required
                                        disabled={loading}
                                        value={memberForm[field]}
                                        onChange={handleMemberChange}
                                        placeholder={field}
                                        className="block w-full rounded bg-white/5 border border-white/10 px-4 py-3 text-white text-xs"
                                    />
                                ))}

                                <div className="relative">
                                    <input
                                        type={showMemberPassword ? "text" : "password"}
                                        name="password"
                                        required
                                        disabled={loading}
                                        value={memberForm.password}
                                        onChange={handleMemberChange}
                                        className="block w-full rounded bg-white/5 border border-white/10 px-4 py-3 pr-12 text-white text-xs"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowMemberPassword(!showMemberPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showMemberPassword ? <Eye /> : <EyeOff />}
                                    </button>
                                </div>

                                <button disabled={loading} className="w-full rounded-xl bg-linear-to-r from-purple-500 to-blue-500 px-4 py-3 text-white">
                                    {loading ? <span className="flex justify-center gap-2"><Circle /> Creating...</span> : "Sign Up"}
                                </button>
                            </div>
                        </div>
                    </form>
                )}

                {/* FOOTER */}
                <div className="text-center p-5">
                    <p className="text-slate-400 text-sm">
                        Already have an account?{" "}
                        <button onClick={() => navigate("/login")} className="text-purple-400">
                            Sign in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
