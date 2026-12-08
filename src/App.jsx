// import React from 'react'

// import Home from './components/Home'
// import Navbar from './pages/Navabar'
// import NotFound from './pages/NotFound'
// import { Route, Routes, useLocation } from 'react-router'
// // import About from './pages/AboutUs'
// import Footer from './pages/Footer'
// import AboutUs from './pages/AboutUs'
// import CoursesAdmission from './components/CoursesAdmission'
// import Contact from './pages/Contact'
// import StudentPanel from './components/StudentPanel'
// function App() {

//     const location = useLocation();
//     const hideFooter = ['/Contact', '/AboutUs', '/dashboard'];
//     return (
//         <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100">
//             <Navbar />
//             <div className="flex-1">
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/AboutUs" element={<AboutUs />} />
//                     <Route path="/Contact" element={<Contact />} />

//                     <Route path="/CoursesAdmission" element={<CoursesAdmission />} />
//                     <Route path="/StudentPanel" element={<StudentPanel />} />
//                     <Route path="*" element={<NotFound />} />

//                 </Routes>


//             </div>
//             {!hideFooter.includes(location.pathname) && <Footer />}
//             {/* eski help se ham footer ko sabhi jagah render hone se bacha sakte hai */}

//         </div>
//     )
// }


// export default App





import React from 'react';

import Home from './components/Home';
import Navbar from './pages/Navabar';
import NotFound from './pages/NotFound';
import Footer from './pages/Footer';
import AboutUs from './pages/AboutUs';
import CoursesAdmission from './components/CoursesAdmission';
import Contact from './pages/Contact';
import StudentPanel from './components/StudentPanel';

import { Route, Routes, useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();

  const hideFooter = [
    '/Contact',
    '/AboutUs',
    '/dashboard'
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">

      <Navbar />

      <div className="flex-1">
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/AboutUs" element={<AboutUs />} />

          <Route path="/Contact" element={<Contact />} />

          <Route path="/CoursesAdmission" element={<CoursesAdmission />} />

          <Route path="/StudentPanel" element={<StudentPanel />} />

          <Route path="*" element={<NotFound />} />

        </Routes>
      </div>

      {!hideFooter.includes(location.pathname) && <Footer />}

    </div>
  );
}

export default App;
