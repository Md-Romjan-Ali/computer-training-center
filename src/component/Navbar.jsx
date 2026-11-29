'use client';

import Link from 'next/link';
import { FaGraduationCap, FaUser } from 'react-icons/fa';
import { Navigation } from './Menu';
import { useParams } from 'next/navigation';
import { useStudentData } from '@/context/StudentDataContext';

export default function Navbar() {
  const params = useParams()
  const { studentData } = useStudentData();
  const routeId = params?.id;
  const studentId = studentData?._id ?? studentData?.id ?? routeId;

  return (
    <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Left Side: Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-2 bg-cyan-500 text-white rounded-lg shadow-md shadow-cyan-200">
                <FaGraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-500 bg-clip-text text-transparent">
                Trainnig-Center
              </span>
            </Link>
          </div>

          {/* Center: Home & Courses Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-slate-600 hover:text-cyan-500 font-medium transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              href="/courses"
              className="text-slate-600 hover:text-cyan-500 font-medium transition-colors duration-200"
            >
              Courses
            </Link>
            {studentId ? (
              <Link
                href={`/mydata/${encodeURIComponent(studentId)}`}
                className="text-slate-600 hover:text-cyan-500 font-medium transition-colors duration-200"
              >
                My Data
              </Link>
            ) : (
              <span
                aria-disabled="true"
                title="Submit a registration to view your data"
                className="cursor-not-allowed text-slate-400 font-medium"
              >
                My Data
              </span>
            )}
          </div>

          {/* Right Side: Login Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <Link
              href="/login"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg font-medium shadow-sm shadow-cyan-200 hover:shadow-cyan-300 transition-all duration-200 active:scale-95"
            >
              <FaUser className="w-4 h-4" />
              <span>Login</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className='md:hidden'>
            <Navigation />
          </div>
        </div>
      </div>
    </nav>
  );
}