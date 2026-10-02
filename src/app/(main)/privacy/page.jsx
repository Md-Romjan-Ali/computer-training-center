import Link from 'next/link';
import { FaGraduationCap, FaUserShield, FaDatabase, FaCookieBite, FaLock, FaEnvelope } from 'react-icons/fa';

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Last updated: October 2026
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none rounded-2xl p-6 sm:p-10 border border-slate-100 dark:border-slate-700/60 transition-colors duration-200 space-y-8">
          
          {/* Overview */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaUserShield className="text-cyan-500" />
              1. Information We Collect
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              At <strong>TechCenter</strong>, we take your privacy seriously. We collect personal information to provide and improve our computer training services. This includes:
            </p>
            <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2 text-sm sm:text-base">
              <li><strong>Personal Identification:</strong> Name, email address, phone number when registering for an account or course.</li>
              <li><strong>Account Credentials:</strong> Passwords (encrypted) and OAuth profile information (Google/GitHub login).</li>
              <li><strong>Learning Data:</strong> Course progress, quiz scores, assignment submissions, and certificates earned.</li>
            </ul>
          </section>

          {/* How We Use Information */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaDatabase className="text-cyan-500" />
              2. How We Use Your Data
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              We process your data for specific operational purposes:
            </p>
            <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2 text-sm sm:text-base">
              <li>To provide access to training modules, live classes, and course materials.</li>
              <li>To send updates regarding class schedules, course completions, and certificates.</li>
              <li>To process payments and verify user identity during authentication (using Better Auth).</li>
            </ul>
          </section>

          {/* Cookies & Tracking */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaCookieBite className="text-cyan-500" />
              3. Cookies and Session Storage
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              We use secure HTTP cookies and local storage to keep you logged in, save dark/light mode preferences, and maintain session security. You can control or disable cookies through your browser settings at any time.
            </p>
          </section>

          {/* Data Protection */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaLock className="text-cyan-500" />
              4. Data Security & Third Parties
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Your passwords and sensitive data are encrypted. We do <strong>not</strong> sell, rent, or trade your personal information to third parties. Data is shared with trusted services only when strictly necessary (e.g., payment gateways or authentication providers).
            </p>
          </section>

          {/* Contact Section */}
          <section className="space-y-3 border-t border-slate-100 dark:border-slate-700/60 pt-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaEnvelope className="text-cyan-500" />
              5. Contact Us
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              If you have any questions or concerns regarding this Privacy Policy or your personal data, please contact our support team at <span className="text-cyan-600 dark:text-cyan-400 font-medium">support@techcenter.com</span>.
            </p>
          </section>

          {/* Back Navigation */}
          <div className="pt-4 flex justify-between items-center text-sm border-t border-slate-100 dark:border-slate-700/60">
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