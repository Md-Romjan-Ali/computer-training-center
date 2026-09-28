import { ArrowRight, Clock3, Globe, LocateFixed, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-200">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/20">
                                <Globe className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">TechAcad</h3>
                                <p className="text-xs text-slate-400">Computer Training Center</p>
                            </div>
                        </div>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                            Empowering students and working professionals with practical computer training, digital literacy, and hands-on hardware support skills.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                            >
                                Apply Now
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="tel:+8801700000000"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                            >
                                Call Us
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Quick Links</h4>
                        <ul className="mt-5 space-y-3 text-sm text-slate-300">
                            <li><a href="#courses" className="transition hover:text-white">Courses</a></li>
                            <li><a href="#" className="transition hover:text-white">About Us</a></li>
                            <li><a href="#" className="transition hover:text-white">Admissions</a></li>
                            <li><a href="#contact" className="transition hover:text-white">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Popular Courses</h4>
                        <ul className="mt-5 space-y-3 text-sm text-slate-300">
                            <li><a href="#courses" className="transition hover:text-white">Diploma in Computer Science</a></li>
                            <li><a href="#courses" className="transition hover:text-white">Certificate in Office Application</a></li>
                            <li><a href="#courses" className="transition hover:text-white">Hardware Troubleshooting</a></li>
                            <li><a href="#courses" className="transition hover:text-white">Digital Literacy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Contact</h4>

                        <div className="mt-5 space-y-4 text-sm text-slate-300">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 text-blue-400" />
                                <span>123 Training Road, Dhaka, Bangladesh</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-blue-400" />
                                <a href="tel:+8801700000000" className="transition hover:text-white">+880 1700-000000</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-blue-400" />
                                <a href="mailto:info@techacad.com" className="transition hover:text-white">info@techacad.com</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Clock3 className="h-4 w-4 text-blue-400" />
                                <span>Sun - Fri: 9:00 AM - 7:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-4 border-t border-slate-800 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
                    <p>© 2026 TechAcad Training Center. All rights reserved.</p>
                    <div className="flex items-center gap-5">
                        <a href="#" className="transition hover:text-white">Privacy</a>
                        <a href="#" className="transition hover:text-white">Terms</a>
                        <a href="#" className="transition hover:text-white">Support</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
