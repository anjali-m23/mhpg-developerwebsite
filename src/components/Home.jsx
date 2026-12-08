

import React, { useEffect, useState } from 'react'
import {
  Users,
  BookOpen,
  GraduationCap,
  CalendarDays,
  ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

// Counter Component
function Counter({ end, suffix = '+' }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1500
    const steps = duration / 20
    const increment = end / steps

    const timer = setInterval(() => {
      start += increment

      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 20)

    return () => clearInterval(timer)
  }, [end])

  return (
    <span>
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  )
}

// Home Component
function Home() {

  const stats = [
    {
      icon: Users,
      number: 5000,
      title: 'Total Students',
      color: 'text-blue-700',
      bg: 'bg-blue-100'
    },
    {
      icon: BookOpen,
      number: 25,
      title: 'Available Courses',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    },
    {
      icon: GraduationCap,
      number: 50,
      title: 'Faculty Members',
      color: 'text-blue-700',
      bg: 'bg-blue-100'
    },
    {
      icon: CalendarDays,
      number: 30,
      title: 'Years of Excellence',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    }
  ]

  return (
    <>
      {/* HERO SECTION */}

      <section className="w-full bg-slate-50 py-10 px-4 md:px-8">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

          {/* Left Side Image */}

          <div className="md:col-span-7 relative group">

            <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-200 rounded-full opacity-50 blur-2xl"></div>

            <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white">

              <img
                className="w-full h-[350px] md:h-[520px] object-cover transition duration-700 group-hover:scale-105"

                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmNLXiQ_mGAAy2dCZPy-ddhpDeeVvlMhZLEJ5l_q8KbDujLpNpTCRjMElZ&s=10" alt="college pic"
              />

              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-950/90 to-transparent p-6 pt-20">

                <p className="text-white text-xl md:text-2xl font-bold">
                  Mohammad Hasan Post Graduate College
                </p>

                <p className="text-blue-100 mt-1">
                  Jaunpur, Uttar Pradesh
                </p>

              </div>

            </div>
          </div>


          <div className="md:col-span-5 md:pl-6 pt-6 md:pt-0">

            <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              Welcome To Our College
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 leading-tight">
              Welcome to

              <span className="block text-blue-700 mt-2">
                MHPG College
              </span>
            </h1>

            <div className="w-20 h-1.5 bg-yellow-500 rounded-full mt-5"></div>

            <h3 className="text-xl font-bold text-blue-800 mt-6">
              Empowering Minds,
              <span className="block">
                Building Futures
              </span>
            </h3>

            <p className="mt-5 text-gray-600 leading-8 text-justify">
              Mohammad Hasan Post Graduate College, Jaunpur,
              is dedicated to providing quality education and
              creating opportunities for academic excellence.
              We inspire students to learn, grow and achieve
              their dreams through knowledge and education.
            </p>

            <p className="mt-5 font-bold text-blue-900 text-lg">
              Learn Today, Lead Tomorrow!
            </p>



            <div className="flex flex-wrap gap-3 mt-3">

              <button

                type="button"
                onClick={() => window.location.href = '/CoursesAdmission'}
                className="flex items-center gap-2 bg-blue-800 hover:bg-blue-950 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition duration-300"
              >
                Explore More
                <ArrowRight size={20} />
              </button> 

               {/* <button

                type="button"
                onClick={() => window.location.href = '/AboutUs'}
                className="flex items-center gap-2 border-2 border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
              >
                <BookOpen size={20} />
                About Us
              </button>  */}

              <li>
                <Link to="/CoursesAdmission" className="flex items-center gap-2 border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white px-6 py-3 rounded-lg font-semibold transition duration-300 ">
                <BookOpen size={20} />
                About us
                </Link>
              </li>


              {/* <button
                type="button"
                onClick={() => navigate('/CoursesAdmission')}
                className="flex items-center gap-2 bg-blue-800 hover:bg-blue-950 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition duration-300"
              >
                Explore More
              </button>

              <button
                type="button"
                onClick={() => navigate('/AboutUs')}
                className="flex items-center gap-2 border-2 border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
              ></button> */}









            </div>

          </div>

        </div>
      </section>



      <section className="w-full bg-white py-16 px-4 md:px-8">

        <div className="max-w-7xl mx-auto">
          <section className="w-full bg-slate-50 py-10 px-2 md:px-8">
            <div className="max-w-7xl mx-auto">

              <div className="text-center mb-12">
                <span className="text-blue-700 font-semibold uppercase tracking-wider text-sm">
                  Our Educational Approach
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mt-3">
                  Shaping Knowledge, Inspiring Excellence
                </h2>

                <div className="w-20 h-1.5 bg-yellow-500 rounded-full mx-auto mt-4"></div>

                <p className="text-gray-600 mt-5 max-w-2xl mx-auto leading-7">
                  We believe that education is not just about learning,
                  but also about developing knowledge, values and skills
                  for a successful future.
                </p>
              </div>

              <div className="max-w-4xl mx-auto">

                {[
                  {
                    no: "01",
                    title: "Academic Excellence",
                    desc: "Providing quality education and building a strong academic foundation."
                  },
                  {
                    no: "02",
                    title: "Knowledge & Learning",
                    desc: "Encouraging students to explore new ideas and develop their abilities."
                  },
                  {
                    no: "03",
                    title: "Student Development",
                    desc: "Promoting confidence, discipline, creativity and leadership."
                  },
                  {
                    no: "04",
                    title: "Bright Future",
                    desc: "Preparing students to face future challenges and achieve success."
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-5 py-6 border-b border-gray-200 last:border-0"
                  >
                    <span className="text-3xl md:text-4xl font-extrabold text-blue-200">
                      {item.no}
                    </span>

                    <div>
                      <h3 className="text-xl font-bold text-blue-950 mb-2">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 leading-7">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </section>



        </div>



      </section>






    </>
  )
}

export default Home





