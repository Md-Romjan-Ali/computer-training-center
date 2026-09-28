import { LogIn, UserPlus, X } from "lucide-react";

export default function AuthModal({ authMode, onClose, onSwitchMode }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-5 top-5 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="mb-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                        {authMode === "login" ? <LogIn className="h-6 w-6" /> : <UserPlus className="h-6 w-6" />}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">
                        {authMode === "login" ? "অ্যাকাউন্টে লগইন করুন" : "নতুন অ্যাকাউন্ট তৈরি করুন"}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">TechAcad কম্পিউটার ট্রেনিং সেন্টারে আপনাকে স্বাগতম</p>
                </div>

                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        onClose();
                    }}
                    className="space-y-4"
                >
                    {authMode === "register" && (
                        <div>
                            <label className="mb-1 block text-xs font-bold text-slate-700">আপনার পূর্ণ নাম</label>
                            <input
                                type="text"
                                required
                                placeholder="মোঃ রহিম হোসেন"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                            />
                        </div>
                    )}

                    <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">ইমেইল বা মোবাইল নম্বর</label>
                        <input
                            type="text"
                            required
                            placeholder="example@gmail.com"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">পাসওয়ার্ড</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-700"
                    >
                        {authMode === "login" ? "লগইন" : "রেজিস্ট্রেশন নিশ্চিত করুন"}
                    </button>
                </form>

                <div className="mt-6 text-center text-xs text-slate-500">
                    {authMode === "login" ? (
                        <p>
                            অ্যাকাউন্ট নেই?{" "}
                            <button type="button" onClick={() => onSwitchMode("register")} className="font-bold text-blue-600 hover:underline">
                                রেজিস্ট্রেশন করুন
                            </button>
                        </p>
                    ) : (
                        <p>
                            আগে থেকেই অ্যাকাউন্ট আছে?{" "}
                            <button type="button" onClick={() => onSwitchMode("login")} className="font-bold text-blue-600 hover:underline">
                                লগইন করুন
                            </button>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
