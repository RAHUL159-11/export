"use client";
import Link from "next/link"

export default function Navbar() {
  return (
    <header className="bg-white border-b-2 border-emerald-200 sticky top-0 z-50 shadow-sm backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
              <img
                src="/image/dastraders.jpg"
                alt="DAS Traders Logo - Agricultural Export Company"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-lg sm:text-2xl font-['Pacifico'] text-emerald-600">
              DAS Traders & Exports
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-3 sm:space-x-8 text-sm sm:text-base">
            {/* ✅ Language Switcher before Home */}


            <Link
              href="/"
              className="text-emerald-600 font-medium border-b-2 border-emerald-600 pb-1 transition-all duration-300"
            >
              Home
            </Link>
            <Link
              href="#products"
              className="text-slate-600 hover:text-emerald-600 transition-all duration-300 hidden sm:block"
            >
              Products
            </Link>
            <Link
              href="/blog"
              className="text-slate-600 hover:text-emerald-600 transition-all duration-300"
            >
              Blog
            </Link>
            <Link
              href="#about"
              className="text-slate-600 hover:text-emerald-600 transition-all duration-300 hidden sm:block"
            >
              About
            </Link>
            <Link
              href="#contact"
              className="text-slate-600 hover:text-emerald-600 transition-all duration-300"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
