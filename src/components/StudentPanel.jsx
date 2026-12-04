

import React, { useState } from 'react';

const students = [
  {
    studentId: 'MHPG2026104',
    password: 'aarav123',
    name: 'Aarav Singh',
    rollNo: 'MHPG2026104',
    course: 'B.Sc. (Mathematics) — 3rd Semester',
    session: '2026–27',
    attendance: '84%',
    feeStatus: 'Paid (Sem III)',
    sgpa: '8.2 SGPA',

    subjects: [
      { code: 'MAT-301', name: 'Algebra & Mathematical Methods', attendance: '88%', status: 'Eligible' },
      { code: 'PHY-302', name: 'Electromagnetic Theory & Optics', attendance: '82%', status: 'Eligible' },
      { code: 'CHE-303', name: 'Chemical Dynamics & Coordination', attendance: '80%', status: 'Eligible' },
      { code: 'VOC-304', name: 'Computer Applications & Web Design', attendance: '90%', status: 'Eligible' },
    ]
  },

  {
    studentId: 'MHPG2026105',
    password: 'rahul123',
    name: 'Rahul Kumar',
    rollNo: 'MHPG2026105',
    course: 'B.A. — 3rd Semester',
    session: '2026–27',
    attendance: '78%',
    feeStatus: 'Paid (Sem III)',
    sgpa: '7.6 SGPA',

    subjects: [
      { code: 'HIN-301', name: 'Hindi Literature', attendance: '80%', status: 'Eligible' },
      { code: 'ENG-302', name: 'English Literature', attendance: '75%', status: 'Eligible' },
      { code: 'POL-303', name: 'Political Science', attendance: '79%', status: 'Eligible' },
      { code: 'HIS-304', name: 'History', attendance: '78%', status: 'Eligible' },
    ]
  },

  {
    studentId: 'MHPG2026106',
    password: 'priya123',
    name: 'Priya Sharma',
    rollNo: 'MHPG2026106',
    course: 'B.Sc. (Mathematics) — 3rd Semester',
    session: '2026–27',
    attendance: '92%',
    feeStatus: 'Paid (Sem III)',
    sgpa: '9.1 SGPA',

    subjects: [
      { code: 'MAT-301', name: 'Algebra & Mathematical Methods', attendance: '95%', status: 'Eligible' },
      { code: 'PHY-302', name: 'Electromagnetic Theory & Optics', attendance: '90%', status: 'Eligible' },
      { code: 'CHE-303', name: 'Chemical Dynamics & Coordination', attendance: '91%', status: 'Eligible' },
      { code: 'VOC-304', name: 'Computer Applications & Web Design', attendance: '92%', status: 'Eligible' },
    ]
  }
];

const notices = [
  {
    date: '02 Dec 2026',
    title: 'Practical examination schedule for B.A. / B.Sc. 3rd Semester released.'
  },
  {
    date: '28 Nov 2026',
    title: 'UP Scholarship biometric verification last date extended till 10 Dec.'
  },
  {
    date: '20 Nov 2026',
    title: 'Library book return & no-dues clearance notice before semester exams.'
  }
];

export default function StudentPanel() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [error, setError] = useState('');

  
  function handleLogin(e) {
    e.preventDefault();

    const student = students.find(
      (s) =>
        s.studentId.toLowerCase() === studentId.trim().toLowerCase() &&
        s.password === password.trim()
    );

    if (student) {
      setStudentData(student);
      setIsLoggedIn(true);
      setActiveTab('dashboard');
      setError('');
      setPassword('');
    } else {
      setError('Invalid Student ID or Password!');
      setStudentData(null);
    }
  }
  function handleLogout() {
    setIsLoggedIn(false);
    setStudentData(null);
    setStudentId('');
    setPassword('');
    setActiveTab('dashboard');
    setError('');
  }

  
  function handleDownload(title) {
    alert(`Document for ${studentData.name}: ${title}`);
  }

  
  const downloads = studentData ? [
    {
      title: 'Semester III Exam Admit Card (2026)',
      type: 'PDF • 240 KB',
      badge: 'New',
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    {
      title: 'Semester II Official Marksheet / Result',
      type: 'PDF • 310 KB',
      badge: 'Verified',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      title: 'Annual Fee Payment Receipt',
      type: 'PDF • 180 KB',
      badge: 'Paid',
      badgeColor: 'bg-amber-100 text-amber-800'
    },
    {
      title: 'VBSPU NEP Updated Syllabus & Notes',
      type: 'ZIP • 4.2 MB',
      badge: 'Study Material',
      badgeColor: 'bg-indigo-100 text-indigo-800'
    }
  ] : [];

  return (
    <section
      id="student-panel"
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50/50 via-white to-amber-50/40 text-slate-800 border-t border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">

          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              Student Portal
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              MHPG{' '}
              <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 bg-clip-text text-transparent">
                Student Panel
              </span>
            </h2>
          </div>

          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
            >
              Logout ↗
            </button>
          )}

        </div>

     
        {!isLoggedIn ? (

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">

              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Student Login
              </h3>

              <p className="text-xs text-slate-500 mb-6">
                Enter your College Unique ID and Password.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Unique ID / Roll Number *
                  </label>

                  <input
                    type="text"
                    required
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter Student ID"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Password *
                  </label>

                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter Password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 font-semibold">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-semibold text-sm shadow-sm transition"
                >
                  Login to Student Dashboard →
                </button>

              </form>

              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">

                <p className="text-xs font-bold text-blue-900 mb-2">
                  Demo Login Details
                </p>

                <p className="text-xs text-blue-800">
                  Aarav: MHPG2026104 / aarav123
                </p>

                <p className="text-xs text-blue-800 mt-1">
                  Rahul: MHPG2026105 / rahul123
                </p>

                <p className="text-xs text-blue-800 mt-1">
                  Priya: MHPG2026106 / priya123
                </p>

              </div>

            </div>

            <div className="lg:col-span-6 space-y-4">

              <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
                What's Inside Student Portal?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

                {[
                  ['Admit Card & Result', 'Download semester admit cards and marksheets.'],
                  ['Attendance Record', 'Track subject-wise attendance percentage.'],
                  ['Fee Receipts', 'View fee payment information.'],
                  ['Notes & Timetable', 'Access syllabus and study material.']
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-blue-50 border border-blue-200"
                  >
                    <p className="text-sm font-bold text-blue-900">
                      {item[0]}
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      {item[1]}
                    </p>
                  </div>
                ))}

              </div>
            </div>

          </div>

        ) : (

          
          <div className="space-y-8">

      
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div>
                <p className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Roll No: {studentData.rollNo} • Session {studentData.session}
                </p>

                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Welcome, {studentData.name}
                </h3>

                <p className="text-sm text-slate-600 mt-1">
                  {studentData.course}
                </p>
              </div>

   
              <div className="grid grid-cols-3 gap-3">

                <div className="px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <p className="text-lg font-extrabold text-emerald-900">
                    {studentData.attendance}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    Attendance
                  </p>
                </div>

                <div className="px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-center">
                  <p className="text-lg font-extrabold text-blue-900">
                    {studentData.sgpa}
                  </p>
                  <p className="text-[11px] font-semibold text-blue-700">
                    Last Result
                  </p>
                </div>

                <div className="px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-center">
                  <p className="text-sm font-extrabold text-amber-900 mt-1">
                    {studentData.feeStatus}
                  </p>
                  <p className="text-[11px] font-semibold text-amber-700">
                    Fee Status
                  </p>
                </div>

              </div>
            </div>

         
            <div className="flex flex-wrap gap-2">

              {[
                { id: 'dashboard', label: 'Subjects & Attendance' },
                { id: 'downloads', label: 'Admit Card, Result & Receipts' },
                { id: 'notices', label: 'Student Notices' }
              ].map((tab) => (

                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>

              ))}

            </div>


            {activeTab === 'dashboard' && (

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="overflow-x-auto">

                  <table className="w-full text-left border-collapse">

                    <thead>
                      <tr className="bg-slate-50 border-b text-xs uppercase text-slate-500">
                        <th className="py-3.5 px-5">Paper Code</th>
                        <th className="py-3.5 px-5">Subject Name</th>
                        <th className="py-3.5 px-5">Attendance</th>
                        <th className="py-3.5 px-5">Exam Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 text-sm">

                      {studentData.subjects.map((sub) => (
                                                <tr key={sub.code} className="hover:bg-slate-50">

                          <td className="py-3.5 px-5 font-semibold text-blue-800">
                            {sub.code}
                          </td>

                          <td className="py-3.5 px-5 font-medium text-slate-800">
                            {sub.name}
                          </td>

                          <td className="py-3.5 px-5 font-bold text-slate-900">
                            {sub.attendance}
                          </td>

                          <td className="py-3.5 px-5">
                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                              {sub.status}
                            </span>
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>
              </div>

            )}

      
            {activeTab === 'downloads' && (

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {downloads.map((doc, idx) => (

                  <div
                    key={idx}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4"
                  >

                    <div>

                      <span className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold mb-1.5 ${doc.badgeColor}`}>
                        {doc.badge}
                      </span>

                      <h4 className="text-sm font-bold text-slate-900">
                        {doc.title}
                      </h4>

                      <p className="text-xs text-slate-500 mt-1">
                        {doc.type}
                      </p>

                    </div>

                    <button
                      onClick={() => handleDownload(doc.title)}
                      className="shrink-0 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-700 text-blue-800 hover:text-white text-xs font-bold transition"
                    >
                      Download ↓
                    </button>

                  </div>

                ))}

              </div>

            )}

            {activeTab === 'notices' && (

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">

                {notices.map((notice, idx) => (

                  <div
                    key={idx}
                    className="pb-4 border-b border-slate-100 last:border-0"
                  >

                    <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                      {notice.date}
                    </span>

                    <p className="text-sm font-medium text-slate-800 mt-2">
                      {notice.title}
                    </p>

                  </div>

                ))}

              </div>

            )}

          </div>

        )}

      </div>
    </section>
  );
}