import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Attendance from "./pages/Attendance";
import Courses from "./pages/Courses";
import Exams from "./pages/Exams";
import Finances from "./pages/Finances";
import Payments from "./pages/Payments";
import Settings from "./pages/Settings";

function App() {
  return (
    // bg-[#f8fafc] waa midabka caddaanka ah ee casriga ah (Off-white)
    <div className="flex bg-[#f8fafc] min-h-screen">

      {/* Sidebar-ka wuxuu ahaanayaa sidisii madowga ahayd */}
      <Sidebar />

      {/* Qaybta dhexda hadda waa caddaan, qoraalkuna waa madow (text-slate-900) */}
      <div className="ml-[260px] flex-1 p-10 text-slate-900">
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/finances" element={<Finances />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>

      </div>
    </div>
  );
}

export default App;



// // ================= App.jsx =================

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Sidebar from "./components/Sidebar";

// import Dashboard from "./pages/Dashboard";
// import Students from "./pages/Students";
// import Teachers from "./pages/Teachers";
// import Attendance from "./pages/Attendance";
// import Courses from "./pages/Courses";
// import Exams from "./pages/Exams";
// import Finances from "./pages/Finances";
// import Payments from "./pages/Payments";
// import Settings from "./pages/Settings";

// function App() {
//   return (
//     <BrowserRouter>

//       <div className="flex">

//         {/* SIDEBAR */}
//         <Sidebar />

//         {/* CONTENT */}
//         <div className="ml-[260px] flex-1">

//           <Routes>

//             <Route path="/" element={<Dashboard />} />

//             <Route path="/students" element={<Students />} />

//             <Route path="/teachers" element={<Teachers />} />

//             <Route path="/attendance" element={<Attendance />} />

//             <Route path="/courses" element={<Courses />} />

//             <Route path="/exams" element={<Exams />} />

//             <Route path="/finances" element={<Finances />} />

//             <Route path="/payments" element={<Payments />} />

//             <Route path="/settings" element={<Settings />} />

//           </Routes>
//         </div>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;



// import { Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";

// // Hubi in faylashan mid walba uu goonidii u jiro
// import Dashboard from "./pages/Dashboard";
// import Students from "./pages/Students";
// import Teachers from "./pages/Teachers"; // <--- Kan hubi
// import Attendance from "./pages/Attendance";
// import Courses from "./pages/Courses";
// import Exams from "./pages/Exams";
// import Finances from "./pages/Finances";
// import Payments from "./pages/Payments";
// import Settings from "./pages/Settings";

// function App() {
//   return (
//     <div className="flex bg-[#071320] min-h-screen text-white">
//       <Sidebar />

//       {/* Main Content Area */}
//       <div className="ml-[260px] flex-1 p-8">
//         <Routes>
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/students" element={<Students />} />
//           <Route path="/teachers" element={<Teachers />} />
//           <Route path="/attendance" element={<Attendance />} />
//           <Route path="/courses" element={<Courses />} />
//           <Route path="/exams" element={<Exams />} />
//           <Route path="/finances" element={<Finances />} />
//           <Route path="/payments" element={<Payments />} />
//           <Route path="/settings" element={<Settings />} />
//         </Routes>
//       </div>
//     </div>
//   );
// }

// export default App;
