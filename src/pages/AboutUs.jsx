import React, { useState } from 'react';

const AboutUs = () => {
  // import React from 'react';

  // const AboutSection = () => {
  const details = [
    {
      label: 'Established',
      value: '1994 (30+ Years of Legacy)',
      dotColor: 'bg-amber-500',
      labelColor: 'text-amber-700',
    },
    {
      label: 'Affiliation',
      value: 'Veer Bahadur Singh Purvanchal University (VBSPU)',
      dotColor: 'bg-blue-600',
      labelColor: 'text-blue-700',
    },
    {
      label: 'Accreditation',
      value: 'NAAC Accredited & UGC Recognized',
      dotColor: 'bg-emerald-600',
      labelColor: 'text-emerald-700',
    },
    {
      label: 'Location',
      value: 'Shahganj Road, Sukkhipur, Jaunpur (U.P.)',
      dotColor: 'bg-indigo-600',
      labelColor: 'text-indigo-700',
    },
  ];

  const stats = [
    {
      number: '30+',
      title: 'Years of Excellence',
      style: 'bg-blue-50/80 border-blue-200 text-blue-900',
      subStyle: 'text-blue-700',
    },
    {
      number: '7,000+',
      title: 'Students Enrolled',
      style: 'bg-amber-50/80 border-amber-200 text-amber-900',
      subStyle: 'text-amber-700',
    },
    {
      number: '100+',
      title: 'Faculty Members',
      style: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
      subStyle: 'text-emerald-700',
    },
    {
      number: '5+',
      title: 'Academic Streams',
      style: 'bg-indigo-50/80 border-indigo-200 text-indigo-900',
      subStyle: 'text-indigo-700',
    },
  ];

  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50/50 via-white to-amber-50/40 text-slate-800"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Heading with Colorful Pill & Gradient Text */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="h-2 w-2 rounded-full bg-amber-500"></span>
            About the Institution
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Mohammad Hasan Post Graduate College,{' '}
            <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 bg-clip-text text-transparent">
              Jaunpur
            </span>
          </h2>
        </div>

        {/* Two-Column Text & Key Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">

          {/* Left: Clean Paragraphs & Gradient Button */}
          <div className="lg:col-span-7 space-y-4 text-slate-600 text-base leading-relaxed">
            <p>
              Founded in 1994 with a vision to impart modern, scientific, and value-based education,{' '}
              <strong className="font-semibold text-blue-900">
                Mohammad Hasan Post Graduate College
              </strong>{' '}
              stands as one of the leading centers of higher learning in Purvanchal.
            </p>
            <p>
              The college offers undergraduate and postgraduate programs across{' '}
              <span className="font-medium text-indigo-700">
                Arts, Science, Commerce, Education, and Computer Applications
              </span>
              . Alongside academic excellence, we focus on discipline, ethical values, and holistic student growth.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-semibold text-sm shadow-sm transition duration-200"
              >
                Explore Courses →
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-100/80 hover:bg-amber-200/80 text-amber-900 font-semibold text-sm transition duration-200"
              >
                Admission Enquiry
              </a>
            </div>
          </div>

          {/* Right: Key Facts with Multi-Color Dots */}
          <div className="lg:col-span-5 lg:border-l border-slate-200 lg:pl-8 space-y-4">
            {details.map((item, index) => (
              <div
                key={index}
                className="pb-3 border-b border-slate-200/60 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${item.dotColor}`}></span>
                  <p className={`text-xs uppercase tracking-wider font-bold ${item.labelColor}`}>
                    {item.label}
                  </p>
                </div>
                <p className="text-sm font-medium text-slate-800 mt-1 pl-4">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Soft-Pastel Colorful Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`rounded-xl border px-4 py-4 transition-transform duration-200 hover:-translate-y-0.5 ${stat.style}`}
            >
              <p className="text-2xl md:text-3xl font-extrabold">
                {stat.number}
              </p>
              <p className={`text-xs font-semibold mt-1 ${stat.subStyle}`}>
                {stat.title}
              </p>
            </div>



          ))}

          {/* <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmNLXiQ_mGAAy2dCZPy-ddhpDeeVvlMhZLEJ5l_q8KbDujLpNpTCRjMElZ&s=10"
              alt="Mohammad Hasan PG College"
              className="w-full h-[320px] object-cover rounded-lg shadow-md"
            />
          </div> */}

        </div>

      </div>
    </section>




  );

};



// export default AboutSection;


export default AboutUs;
