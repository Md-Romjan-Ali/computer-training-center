import { ArrowRight, CheckCircle2, Cpu, MonitorSmartphone, PlayCircle, Star, TrendingUp } from "lucide-react";

export default function HeroSection() {
    const stats = [
        { label: "Students Trained", value: "12k+" },
        { label: "Computer Labs", value: "18+" },
        { label: "Practical Results", value: "96%" },
    ];

    const quickCourses = [
        "Diploma in Computer Science & Technology",
        "Certificate in Computer Office Application",
        "Troubleshooting in Hardware",
    ];

    return (
        <section className="relative overflow-hidden bg-slate-50 pb-20 pt-8 text-slate-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.15),_transparent_30%)]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-700 shadow-sm">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            Computer skills for practical career growth
                        </div>

                        <h1 className="max-w-xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                            Learn computer skills that
                            <span className="mt-3 block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                                build your future
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                            Build confidence with professional computer education, practical lab sessions, and job-ready training in office applications, digital systems, and hardware troubleshooting.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#courses"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5"
                            >
                                Explore courses
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
                            >
                                <PlayCircle className="h-4 w-4" />
                                Free consultation
                            </a>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-700">
                            {quickCourses.map((course) => (
                                <span
                                    key={course}
                                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium shadow-sm"
                                >
                                    {course}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -left-8 top-8 h-28 w-28 rounded-full bg-blue-200/60 blur-3xl" />
                        <div className="absolute -right-4 bottom-4 h-32 w-32 rounded-full bg-violet-200/70 blur-3xl" />

                        <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
                            <div className="rounded-2xl bg-slate-900 p-5 text-white">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Featured Program</p>
                                        <h2 className="mt-2 text-2xl font-bold">Diploma in Computer Science & Technology</h2>
                                    </div>
                                    <div className="rounded-xl bg-emerald-500/20 p-2 text-emerald-300">
                                        <TrendingUp className="h-5 w-5" />
                                    </div>
                                </div>

                                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl bg-slate-800/80 p-3">
                                        <p className="text-xs text-slate-300">Duration</p>
                                        <p className="mt-2 text-lg font-semibold">12 Months</p>
                                    </div>
                                    <div className="rounded-xl bg-slate-800/80 p-3">
                                        <p className="text-xs text-slate-300">Mode</p>
                                        <p className="mt-2 text-lg font-semibold">Lab + Theory</p>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-3">
                                    {[
                                        "Computer fundamentals & digital literacy",
                                        "Office tools & productivity software",
                                        "Hardware troubleshooting & maintenance",
                                    ].map((item) => (
                                        <div key={item} className="flex items-center gap-3 rounded-xl bg-slate-800/70 p-3 text-sm text-slate-100">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-3 gap-3">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
                                        <div className="text-xl font-black text-slate-900">{stat.value}</div>
                                        <div className="mt-1 text-[11px] text-slate-600">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
