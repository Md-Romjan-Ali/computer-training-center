import Link from 'next/link';
import { FaGraduationCap, FaShieldAlt, FaBook, FaUserCheck, FaBan, FaCreditCard } from 'react-icons/fa';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="p-3 bg-cyan-500 text-white rounded-xl shadow-lg shadow-cyan-500/20">
              <FaGraduationCap className="w-8 h-8" />
            </div>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Last updated: October 2026
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none rounded-2xl p-6 sm:p-10 border border-slate-100 dark:border-slate-700/60 transition-colors duration-200 space-y-8">
          
          {/* Introduction */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaShieldAlt className="text-cyan-500" />
              1. Introduction
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Welcome to <strong>TechCenter</strong>. By accessing our website, enrolling in our computer training courses, or using our learning management services, you agree to comply with and be bound by the following terms and conditions.
            </p>
          </section>

          {/* Account Eligibility */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaUserCheck className="text-cyan-500" />
              2. Account Registration & Security
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              When creating an account on our platform, you must provide accurate and complete information. You are solely responsible for maintaining the confidentiality of your credentials (email, password) and for all activities that occur under your account.
            </p>
          </section>

          {/* Course Enrollment & Payments */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaCreditCard className="text-cyan-500" />
              3. Course Access & Payment Terms
            </h2>
            <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2 text-sm sm:text-base">
              <li>Course fees must be paid in full or according to approved installment plans prior to class access.</li>
              <li>Enrolled courses are personal to you and cannot be transferred to another individual.</li>
              <li>Refund requests are subject to our refund policy within 7 days of course purchase before course materials are heavily consumed.</li>
            </ul>
          </section>

          {/* Intellectual Property */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaBook className="text-cyan-500" />
              4. Intellectual Property Rights
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              All training materials, course videos, practice files, code snippets, and certificates provided by TechCenter are owned by or licensed to us. You may not record, redistribute, sell, or publicly share course content without explicit permission.
            </p>
          </section>

          {/* User Code of Conduct */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaBan className="text-cyan-500" />
              5. Prohibited Conduct
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Students and users are strictly prohibited from:
            </p>
            <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2 text-sm sm:text-base">
              <li>Sharing account access credentials with non-registered users.</li>
              <li>Using offensive or abusive language in discussion forums or live classes.</li>
              <li>Attempting to bypass platform security or scraping course data.</li>
            </ul>
          </section>

          {/* Termination & Updates */}
          <section className="space-y-3 border-t border-slate-100 dark:border-slate-700/60 pt-6">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              We reserve the right to suspend or terminate accounts that violate these terms. Terms may be updated periodically, and continued use of the platform signifies acceptance of any modified terms.
            </p>
          </section>

          {/* Back Action */}
          <div className="pt-4 flex justify-between items-center text-sm">
            <Link 
              href="/register" 
              className="font-medium text-cyan-600 hover:text-cyan-500 dark:text-cyan-400 flex items-center gap-1"
            >
              ← Back to Registration
            </Link>
            <Link 
              href="/" 
              className="font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Go to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}