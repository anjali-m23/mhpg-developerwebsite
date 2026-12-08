
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isMobile, setIsMobile] = useState(false)


  const navLink =
    "relative inline-block w-fit font-medium text-gray-800 hover:text-emerald-700 " +
    "after:content-[''] after:absolute after:left-0 after:-bottom-1 " +
    "after:w-0 after:h-[2px] after:bg-emerald-700 " +
    "after:transition-all after:duration-300 hover:after:w-full"

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#EBE8DF] shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">

            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-900 text-amber-400 shadow-md border border-amber-400/30">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-7 h-7"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M8 10h2a2 2 0 0 1 2 2v3a2 2 0 0 0-2-2H8v-3z" />
                <path d="M16 10h-2a2 2 0 0 0-2 2v3a2 2 0 0 1 2-2h2v-3z" />
              </svg>

            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-2xl font-extrabold text-slate-900">
                  MHPG <span className="text-emerald-700">COLLEGE</span>
                </span>

                <span className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded">
                  Est. 1994
                </span>
              </div>

              <span className="text-[9px] sm:text-xs text-slate-600">
                Mohammad Hasan Post Graduate College, Jaunpur
              </span>
            </div>

          </Link>

        
          <div className="hidden lg:flex items-center gap-6">

            <Link to="/" className={navLink}>Home</Link>

            <input
              type="text"
              placeholder="Search course..."
              className="border rounded-full px-4 py-2 w-48 outline-none focus:border-emerald-600"
            />

            <Link to="/AboutUs" className={navLink}>About Us</Link>

            <Link to="/CoursesAdmission" className={navLink}>
              Courses Admission
            </Link>

            <Link to="/StudentPanel" className={navLink}>
              Student Panel
            </Link>

            <Link to="/Contact" className={navLink}>contact</Link>

          </div>

  
          <button
            onClick={() => setIsMobile(!isMobile)}
            className="lg:hidden p-2 text-slate-900 hover:bg-emerald-100 rounded-lg"
            aria-label={isMobile ? "Close menu" : "Open menu"}
            aria-expanded={isMobile}
          >
            {isMobile ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      
        {isMobile && (
          <div className="lg:hidden flex flex-col items-start gap-5 mt-4 pb-4 border-t pt-4">

            <Link
              to="/"
              onClick={() => setIsMobile(false)}
              className={navLink}
            >
              Home
            </Link>

            <input
              type="text"
              placeholder="Search course..."
              className="border rounded-full px-4 py-2 w-full outline-none focus:border-emerald-600"
            />

            <Link
              to="/AboutUs"
              onClick={() => setIsMobile(false)}
              className={navLink}
            >
              AboutUs
            </Link>

            <Link
              to="/CoursesAdmission"
              onClick={() => setIsMobile(false)}
              className={navLink}
            >
              Courses Admission
            </Link>

            <Link
              to="/StudentPanel"
              onClick={() => setIsMobile(false)}
              className={navLink}
            >
              Student Panel
            </Link>

            <Link
              to="/Contact"
              onClick={() => setIsMobile(false)}
              className={navLink}
            >
            contact
            </Link>

          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar



