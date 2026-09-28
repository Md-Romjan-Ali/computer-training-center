"use client";

import { Laptop, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <a href="#" className="group flex items-center gap-3">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/25 transition group-hover:scale-105">
                        <Laptop className="h-6 w-6" />
                        <span className="absolute -right-1 -top-1 flex h-3 w-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                        </span>
                    </div>

                    <div className="flex flex-col">
                        <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
                            TechAcad
                        </span>
                        <span className="-mt-1 text-[11px] font-bold tracking-wide text-slate-500">
                            Computer Training Center
                        </span>
                    </div>
                </a>
<div className="flex items-center gap-2">
    <Link href={'/'} className="hover:bg-gray-300 px-3 py-1.5 rounded-2xl">
    Home
    </Link>
    <Link href={'/enroll'}  className="hover:bg-gray-300 px-3 py-1.5 rounded-2xl">
    Enroll
    </Link>
</div>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
                    >
                        <span className="inline-flex items-center gap-2">
                            <LogIn className="h-4 w-4" />
                            Login
                        </span>
                    </button>

                    <button
                        type="button"
                        className="rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                        <span className="inline-flex items-center gap-2">
                            <UserPlus className="h-4 w-4" />
                            Register
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}