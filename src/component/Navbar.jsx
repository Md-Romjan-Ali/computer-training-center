"use client";

import { useEffect, useState } from "react";
import { Laptop, LogIn, Menu, UserPlus, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    const [isVisible, setIsVisible] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        let previousScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const scrollDifference = currentScrollY - previousScrollY;

            if (currentScrollY <= 80) {
                setIsVisible(true);
            } else if (scrollDifference > 4) {
                setIsVisible(false);
                setIsMenuOpen(false);
            } else if (scrollDifference < -4) {
                setIsVisible(true);
            }

            previousScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                <Link href="/" className="group flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm transition-colors group-hover:bg-blue-800">
                        <Laptop className="h-5 w-5" />
                    </div>
                    <span className="flex min-w-0 flex-col">
                        <span className="truncate text-lg font-extrabold leading-tight text-slate-900">TechAcad</span>
                        <span className="hidden truncate text-xs font-medium text-slate-500 sm:block">
                            Computer Training Center
                        </span>
                    </span>
                </Link>

                <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
                    <Link
                        href="/"
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700"
                    >
                        Home
                    </Link>
                    <Link
                        href="/enroll"
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700"
                    >
                        Enroll
                    </Link>
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700"
                    >
                        <LogIn className="h-4 w-4" />
                        Login
                    </button>
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                    >
                        <UserPlus className="h-4 w-4" />
                        Register
                    </button>
                </div>

                <button
                    type="button"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
                >
                    {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {isMenuOpen && (
                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    className="border-t border-slate-200 bg-white px-4 py-3 md:hidden sm:px-6"
                >
                    <div className="mx-auto flex max-w-7xl flex-col gap-1">
                        <Link
                            href="/"
                            onClick={() => setIsMenuOpen(false)}
                            className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                        >
                            Home
                        </Link>
                        <Link
                            href="/enroll"
                            onClick={() => setIsMenuOpen(false)}
                            className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                        >
                            Enroll
                        </Link>
                        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen(false)}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-700"
                            >
                                <LogIn className="h-4 w-4" />
                                Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen(false)}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white"
                            >
                                <UserPlus className="h-4 w-4" />
                                Register
                            </button>
                        </div>
                    </div>
                </nav>
            )}
        </header>
    );
}