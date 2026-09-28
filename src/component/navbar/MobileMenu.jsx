import { GraduationCap, Phone, Sparkles } from "lucide-react";

export default function MobileMenu({
    courseItems,
    facilityItems,
    onClose,
    onOpenAuth,
}) {
    return (
        <div className="space-y-4 border-t border-slate-200 bg-white px-4 pb-6 pt-3 md:hidden">
            <div className="space-y-2">
                <div className="rounded-xl bg-slate-50 p-2">
                    <div className="flex items-center gap-2 px-2 py-1 text-xs font-bold uppercase text-slate-500">
                        <GraduationCap className="h-4 w-4 text-blue-500" />
                        <span>কোর্সসমূহ (Courses)</span>
                    </div>
                    <div className="mt-2 space-y-1 pl-2">
                        {courseItems.map((item) => (
                            <a
                                key={item.name}
                                href="#courses"
                                onClick={onClose}
                                className="block py-1.5 text-sm font-medium text-slate-700 hover:text-blue-600"
                            >
                                • {item.name}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-2">
                    <div className="flex items-center gap-2 px-2 py-1 text-xs font-bold uppercase text-slate-500">
                        <Sparkles className="h-4 w-4 text-amber-500" />
                        <span>সুযোগ-সুবিধা (Facilities)</span>
                    </div>
                    <div className="mt-2 space-y-1 pl-2">
                        {facilityItems.map((item) => (
                            <a
                                key={item.name}
                                href="#facilities"
                                onClick={onClose}
                                className="block py-1.5 text-sm font-medium text-slate-700 hover:text-blue-600"
                            >
                                • {item.name}
                            </a>
                        ))}
                    </div>
                </div>

                <a
                    href="#contact"
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                    <Phone className="h-4 w-4 text-emerald-500" />
                    <span>যোগাযোগ (Contact Us)</span>
                </a>
            </div>

            <div className="flex flex-col gap-2 border-t border-slate-200 pt-3">
                <button
                    type="button"
                    onClick={() => onOpenAuth("login")}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700"
                >
                    লগইন (Login)
                </button>
                <button
                    type="button"
                    onClick={() => onOpenAuth("register")}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md"
                >
                    রেজিস্ট্রেশন করুন (Register)
                </button>
            </div>
        </div>
    );
}
