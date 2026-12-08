import React, { useState } from 'react';
import { Link } from 'react-router-dom';


export default function CoursesAdmission() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Professional & Education'];

  const courses = [


    {
      name: 'Bachelor of Arts (B.A.)',
      category: 'Undergraduate (UG)',
      duration: '3 Years (6 Semesters)',
      eligibility: '10+2 (Intermediate) in any stream',
      subjects: 'Hindi, English, Urdu, Sanskrit, Political Science, Sociology, History, Geography, Economics, Home Science',
      badgeStyle: 'bg-blue-100 text-blue-800',
      cardStyle: 'border-blue-200/80 hover:border-blue-400',
    },
    {
      name: 'Bachelor of Science (B.Sc.)',
      category: 'Undergraduate (UG)',
      duration: '3 Years (6 Semesters)',
      eligibility: '10+2 with Science (PCM / PCB)',
      subjects: 'Physics, Chemistry, Mathematics, Zoology, Botany, Biotechnology',
      badgeStyle: 'bg-emerald-100 text-emerald-800',
      cardStyle: 'border-emerald-200/80 hover:border-emerald-400',
    },
    {
      name: 'Bachelor of Commerce (B.Com.)',
      category: 'Undergraduate (UG)',
      duration: '3 Years (6 Semesters)',
      eligibility: '10+2 with Commerce or equivalent',
      subjects: 'Accounting, Business Economics, Finance, Corporate Law, Taxation',
      badgeStyle: 'bg-amber-100 text-amber-800',
      cardStyle: 'border-amber-200/80 hover:border-amber-400',
    },
    {
      name: 'Master of Arts (M.A.)',
      category: 'Postgraduate (PG)',
      duration: '2 Years (4 Semesters)',
      eligibility: 'Bachelor’s Degree in relevant subject',
      subjects: 'Hindi, English, Political Science, Sociology, Ancient & Medieval History, Geography, Economics, Urdu',
      badgeStyle: 'bg-indigo-100 text-indigo-800',
      cardStyle: 'border-indigo-200/80 hover:border-indigo-400',
    },
    {
      name: 'Master of Science (M.Sc.)',
      category: 'Postgraduate (PG)',
      duration: '2 Years (4 Semesters)',
      eligibility: 'B.Sc. Degree in relevant subject',
      subjects: 'Chemistry, Zoology, Botany, Physics, Mathematics',
      badgeStyle: 'bg-teal-100 text-teal-800',
      cardStyle: 'border-teal-200/80 hover:border-teal-400',
    },


    
    {
      name: 'Master of Commerce (M.Com.)',
      category: 'Postgraduate (PG)',
      duration: '2 Years (4 Semesters)',
      eligibility: 'B.Com. or equivalent degree',
      subjects: 'Advanced Accounting, Financial Management, Business Environment',
      badgeStyle: 'bg-orange-100 text-orange-800',
      cardStyle: 'border-orange-200/80 hover:border-orange-400',
    },
    {
      name: 'B.Ed. & D.El.Ed. (BTC)',
      category: 'Professional & Education',
      duration: '2 Years',
      eligibility: 'Graduation (50%+) / UP B.Ed. JEE & State Counselling',
      subjects: 'NCTE Approved Teacher Training & Pedagogy Programs',
      badgeStyle: 'bg-purple-100 text-purple-800',
      cardStyle: 'border-purple-200/80 hover:border-purple-400',
    },
    {
      name: 'BCA & BBA',
      category: 'Professional & Education',
      duration: '3 Years (6 Semesters)',
      eligibility: '10+2 in any stream (Maths/Computer preferred for BCA)',
      subjects: 'Software Development, Database, Management & Business Administration',
      badgeStyle: 'bg-rose-100 text-rose-800',
      cardStyle: 'border-rose-200/80 hover:border-rose-400',
    },
  ];

  const admissionSteps = [
    {
      step: '01',
      title: 'Online Registration',
      desc: 'Fill out the registration form online on the college admission portal to generate your Unique ID.',
      color: 'bg-blue-600',
    },
    {
      step: '02',
      title: 'ID Verification',
      desc: 'College admission cell verifies your registration details and approves your Unique ID on the next working day.',
      color: 'bg-indigo-600',
    },
    {
      step: '03',
      title: 'Admission Form & Fee',
      desc: 'Log in with your Unique ID, select your subject combination, pay the admission fee, and submit the form.',
      color: 'bg-amber-500',
    },
    {
      step: '04',
      title: 'Document Verification',
      desc: 'Visit the college campus with original mark sheets and certificates for final verification.',
      color: 'bg-emerald-600',
    },
  ];

  const documents = [
    '10th & 12th Mark Sheets and Certificates (Original + Photocopy)',
    'Graduation Mark Sheets (For PG & B.Ed. Applicants)',
    'Transfer Certificate (TC) / Migration & Character Certificate',
    'Recent Passport Size Photographs & Aadhaar Card Copy',
    'Caste, Income & Domicile Certificate (If applicable for scholarship/reservation)',
  ];

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <section
      id="courses"
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50/40 via-white to-indigo-50/40 text-slate-800 border-t border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="h-2 w-2 rounded-full bg-amber-500"></span>
            Academics &amp; Admissions
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Courses Offered &amp;{' '}
            <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 bg-clip-text text-transparent">
              Admission Process
            </span>
          </h2>
          <p className="text-slate-600 text-base mt-2 max-w-2xl">
            Affiliated with Veer Bahadur Singh Purvanchal University (VBSPU), Jaunpur. Explore our UG, PG, and teacher education programs.
          </p>
        </div>


        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

    
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {filteredCourses.map((course, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-2xl p-6 border transition-all duration-200 shadow-sm hover:shadow-md ${course.cardStyle}`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${course.badgeStyle}`}>
                  {course.category}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {course.duration}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {course.name}
              </h3>

              <p className="text-xs text-slate-600 mb-2">
                <strong className="text-slate-800">Eligibility:</strong> {course.eligibility}
              </p>

              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                <strong className="text-slate-700">Subjects:</strong> {course.subjects}
              </p>

              <Link
                to="/Contact"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900 underline underline-offset-4"
              >
                Apply / Enquire Now →
              </Link>
            </div>
          ))}
        </div>

      
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-10 border-t border-slate-200">
          
          
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              How to Apply (Admission Steps)
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Simple 4-step merit-based admission process at Mohammad Hasan PG College.
            </p>

            <div className="space-y-4">
              {admissionSteps.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white text-xs font-extrabold ${item.color}`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        
          <div className="lg:col-span-5 bg-gradient-to-br from-amber-50/70 via-white to-blue-50/70 rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Documents Required
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Keep these documents ready during form submission &amp; counseling:
            </p>

            <ul className="space-y-3 mb-6">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                  <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
              {/* <Link
                to="/Contact"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center
                 justify-center px-5 py-3 rounded-xl bg-gradient-to-r
                  from-blue-700 to-indigo-700 hover:from-blue-800
                   hover:to-indigo-800 text-white font-semibold
                    text-xs sm:text-sm shadow-sm transition"
              >
              Click here to learn more
              </Link> */}

  <div>

                <Link to="/Contact" 
                 className="w-full inline-flex items-center
                 justify-center px-5 py-3 rounded-xl bg-gradient-to-r
                  from-blue-700 to-indigo-700 hover:from-blue-800
                   hover:to-indigo-800 text-white font-semibold
                    text-xs sm:text-sm shadow-sm transition" >
                
                  {/* <ArrowRight size={20} /> */}
                  Click here to learn More
                </Link>
              </div>


              <p className="text-[11px] text-center text-slate-500">
                Helpdesk: +91 5452-268500 (10:00 AM – 4:00 PM)
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
 }




