import { ArrowRight, PhoneCall } from "lucide-react";

export default function CTASection() {
    return (
        <section id="contact" className="bg-slate-900 py-20 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-[32px] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 shadow-[0_20px_60px_rgba(59,130,246,0.45)] sm:p-10 lg:p-12">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Get started</p>
                            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                                Start your computer training journey today
                            </h2>
                            <p className="mt-4 text-base text-blue-50/90">
                                Choose the right course for your career and get expert guidance for office productivity, digital literacy, and hardware support training.
                            </p>
                        </div>

                        <div className="flex flex-col gap-4 sm:flex-row">
                            <a
                                href="tel:+8801700000000"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5"
                            >
                                <PhoneCall className="h-4 w-4" />
                                +880 1700-000000
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/15"
                            >
                                Apply for admission
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
