import Link from 'next/link';
import {
    FaGraduationCap,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaFacebook,
    FaYoutube,
} from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 transition-colors duration-200 print:hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Brand & About */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="p-2 bg-cyan-500 text-white rounded-lg shadow-sm shadow-cyan-500/20">
                                <FaGraduationCap className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-500 bg-clip-text text-transparent">
                                Training-Center
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed">
                            Practical computer &amp; technical skill development training center. Learn MS Office, Graphic Design, Operating Systems, and modern IT skills.
                        </p>
                        <div className="flex items-center gap-3 pt-1">
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-cyan-500 hover:text-white transition-colors"
                            >
                                <FaFacebook className="w-4 h-4" />
                            </a>
                            <a
                                href="#"
                                aria-label="YouTube"
                                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-cyan-500 hover:text-white transition-colors"
                            >
                                <FaYoutube className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                            Quick Links
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link href="/" className="hover:text-cyan-500 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/courses" className="hover:text-cyan-500 transition-colors">
                                    Courses
                                </Link>
                            </li>
                            <li>
                                <Link href="/register" className="hover:text-cyan-500 transition-colors">
                                    Student Admission
                                </Link>
                            </li>
                            <li>
                                <Link href="/login" className="hover:text-cyan-500 transition-colors">
                                    Student Login
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Popular Courses */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                            Our Courses
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link href="/courses" className="hover:text-cyan-500 transition-colors">
                                    Computer Office Application
                                </Link>
                            </li>
                            <li>
                                <Link href="/courses" className="hover:text-cyan-500 transition-colors">
                                    Diploma in Computer Science and Technology
                                </Link>
                            </li>
                            <li>
                                <Link href="/courses" className="hover:text-cyan-500 transition-colors">
                                    Operating System Fundamentals
                                </Link>
                            </li>
                            <li>
                                <Link href="/courses" className="hover:text-cyan-500 transition-colors">
                                    Hardware &amp; Troubleshooting
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                            Contact Us
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2.5">
                                <FaMapMarkerAlt className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                                <span className="italic">
                                    আখের মামুদ বাজার, শেরপুর সদর, শেরপুর
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FaPhoneAlt className="w-4 h-4 text-cyan-500 shrink-0" />
                                <span>+880 1990-211158</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FaEnvelope className="w-4 h-4 text-cyan-500 shrink-0" />
                                <span>romjan.merndev@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Copyright & Legal Links */}
                <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <p>&copy; {new Date().getFullYear()} TechCenter. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/terms" className="hover:text-cyan-500 transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/privacy" className="hover:text-cyan-500 transition-colors">
                            Privacy Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}