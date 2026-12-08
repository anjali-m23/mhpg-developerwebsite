
import React from 'react'
import { Link } from 'react-router'
import {
  MapPin,
  Mail,
  Phone,
  GraduationCap
} from 'lucide-react'

function Footer() {

  
  return (
    <footer className="bg-blue-50 text-slate-700">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

        
          <div>

            <div className="flex items-center gap-3 mb-4">

              <GraduationCap
                size={38}
                className="text-blue-700"
              />

              <h2 className="text-xl font-extrabold text-blue-950">
                MHPG <span className="text-blue-700">COLLEGE</span>
              </h2>

            </div>

            <p className="text-slate-600 text-sm leading-7">
              Mohammad Hasan Post Graduate College,
              Jaunpur, Uttar Pradesh.

              Dedicated to providing quality education
              and building a bright future for students.
            </p>

          </div>


          <div>

            <h3 className="text-lg font-bold text-blue-950 mb-5">
              Quick Links
            </h3>

            <div className="w-12 h-1 bg-yellow-500 rounded-full mb-5"></div>

            <ul className="space-y-3 text-sm">

              <li>
                <Link to="/" className="hover:text-blue-700 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/AboutUs" className="hover:text-blue-700 transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/CoursesAdmission" className="hover:text-blue-700 transition">
                  Courses Admission
                </Link>
              </li>

              <li>
                <Link to="/StudentPanel" className="hover:text-blue-700 transition">
                  Student Panel
                </Link>
              </li>

              <li>
                <Link to="/Contact" className="hover:text-blue-700 transition">
                  Contact Us
                </Link>
              </li>

            </ul>

          </div>

    
          <div>

            <h3 className="text-lg font-bold text-blue-950 mb-5">
              Contact Information
            </h3>

            <div className="w-12 h-1 bg-yellow-500 rounded-full mb-5"></div>

            <div className="space-y-4 text-sm">

              <div className="flex items-start gap-3">
                <MapPin size={19} className="text-blue-700 shrink-0" />
                <p>
                  Mohammad Hasan Post Graduate College,
                  Jaunpur, Uttar Pradesh, India.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-700 shrink-0" />
                <span>College Phone Number</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-700 shrink-0" />
                <span>College Email Address</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      
      <div className="bg-blue-100 border-t border-blue-200">

        <div className="max-w-7xl mx-auto px-6 py-5 text-center">

          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} MHPG College.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
