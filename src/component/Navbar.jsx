'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaGraduationCap, FaUser } from 'react-icons/fa';
import { Navigation } from './Menu';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Side: Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-2 bg-cyan-500 text-white rounded-lg shadow-md shadow-cyan-200">
                <FaGraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-500 bg-clip-text text-transparent">
                TechCenter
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
             <Navigation/>
          </div>
        </div>
      </div>
    </nav>
  );
}