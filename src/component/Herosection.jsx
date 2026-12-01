'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FaGraduationCap,
    FaArrowRight,
    FaPlay,
    FaCheckCircle,
    FaLaptopHouse,
    FaFileWord,
    FaDesktop,
    FaPalette,
    FaImage,
} from 'react-icons/fa';

export default function Hero() {
    const featuredCourses = [
        { name: 'MS Office Suite', icon: FaFileWord, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/40' },
        { name: 'Graphic Design (Photoshop & Illustrator)', icon: FaPalette, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-950/40' },
        { name: 'Operating System & Computer Fundamentals', icon: FaDesktop, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-950/40' },
    ];

    return (
        <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-200 py-12 lg:py-20">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="space-y-6 text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/50 text-xs sm:text-sm font-semibold"
                        >
                            <FaGraduationCap className="text-cyan-500 w-4 h-4" />
                            <span>Government Approved Computer Training Center</span>
                        </motion.div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                            Build Essential IT Skills with{' '}
                            <span className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                                TechCenter
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Master Practical Computer Skills—from <strong>MS Office</strong> &amp; <strong>Operating Systems</strong> to <strong>Photoshop</strong>, <strong>Illustrator</strong>, and Professional Graphics Design with expert hands-on guidance.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                            <button
                                onClick={() => alert('Sorry for the inconvenience, this feature is currently under development.')}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-200 active:scale-95"
                            >
                                <span>Browse All Courses</span>
                                <FaArrowRight className="w-4 h-4" />
                            </button>


                            <Link
                                href="registration"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 font-semibold rounded-xl border border-slate-200 dark:border-slate-700 transition-all duration-200 active:scale-95"
                            >
                                <div className="w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-900/50 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                                    <FaPlay className="w-3 h-3 ml-0.5" />
                                </div>
                                <span>Registration Now!</span>
                            </Link>
                        </div>

                        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left">
                            <div>
                                <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">100%</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Practical Lab</p>
                            </div>
                            <div>
                                <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">15k+</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Students Trained</p>
                            </div>
                            <div>
                                <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Govt.</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Certified</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
                        className="relative flex items-center justify-center"
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl transform rotate-3 scale-95" />

                        <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-5">
                            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/80 pb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Popular Training Programs</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Hands-on practical training courses</p>
                                </div>
                                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold rounded-full border border-cyan-500/20">
                                    New Batch
                                </span>
                            </div>

                            <div className="space-y-3">
                                {featuredCourses.map((course, index) => {
                                    const Icon = course.icon;
                                    return (
                                        <motion.div
                                            key={index}
                                            whileHover={{ scale: 1.02 }}
                                            className="flex items-center gap-4 p-3.5 rounded-xl border border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm"
                                        >
                                            <div className={`p-3 rounded-lg ${course.bg}`}>
                                                <Icon className={`w-5 h-5 ${course.color}`} />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{course.name}</h4>
                                                <p className="text-[11px] text-slate-500 dark:text-slate-400">Basic to Advanced Module</p>
                                            </div>
                                            <span className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Details →</span>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/80">
                                <span>Tools Covered:</span>
                                <div className="flex items-center gap-3 text-lg">
                                    <FaFileWord className="text-blue-600" title="MS Word / Office" />
                                    <FaImage className="text-blue-500" title="Photoshop" />
                                    <FaPalette className="text-amber-500" title="Illustrator" />
                                    <FaDesktop className="text-emerald-500" title="Windows OS" />
                                </div>
                            </div>
                        </div>

                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                            className="absolute -top-4 -right-2 sm:right-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xl rounded-2xl p-3 flex items-center gap-3 z-20"
                        >
                            <div className="p-2 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-500 rounded-xl">
                                <FaCheckCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">Verified Certificate</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400">After Course Completion</p>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                            className="absolute -bottom-6 -left-2 sm:left-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xl rounded-2xl p-3 flex items-center gap-3 z-20"
                        >
                            <div className="p-2 bg-cyan-100 dark:bg-cyan-950/80 text-cyan-500 rounded-xl">
                                <FaLaptopHouse className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">Lab &amp; Practice</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400">1 Student 1 PC System</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}