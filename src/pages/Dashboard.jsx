// import { useEffect, useState } from "react";

// function Dashboard() {
//   const [students, setStudents] = useState([]);
//   const [teachers, setTeachers] = useState([]);

//   useEffect(() => {
//     const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
//     const savedTeachers = JSON.parse(localStorage.getItem("teachers")) || [];

//     setStudents(savedStudents);
//     setTeachers(savedTeachers);
//   }, []);

//   return (
//     <div className="flex-1 bg-[#f4f5f9] min-h-screen p-8">
//       {/* TOP */}
//       <div className="flex justify-between items-center mb-10">
//         <div>
//           <h1 className="text-[42px] font-bold text-[#111827]">Dashboard</h1>
//           <p className="text-gray-400 text-[17px] mt-2">Welcome back Admin User</p>
//         </div>

//         {/* USER */}
//         <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-2xl border border-gray-100">
//           <div className="w-11 h-11 rounded-xl bg-[#edf2f7] flex items-center justify-center font-semibold">
//             A
//           </div>
//           <div>
//             <h3 className="font-semibold text-[15px]">Admin User</h3>
//             <p className="text-gray-400 text-sm">Principal</p>
//           </div>
//         </div>
//       </div>

//       {/* CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm">
//           <p className="text-gray-400 text-[16px]">Total Students</p>
//           <h1 className="text-[42px] font-bold mt-3 text-[#111827]">
//             {students.length}
//           </h1>
//         </div>

//         <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm">
//           <p className="text-gray-400 text-[16px]">Total Teachers</p>
//           <h1 className="text-[42px] font-bold mt-3 text-[#111827]">
//             {teachers.length}
//           </h1>
//         </div>

//         <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm">
//           <p className="text-gray-400 text-[16px]">Revenue</p>
//           <h1 className="text-[42px] font-bold mt-3 text-[#111827]">$140</h1>
//         </div>
//       </div>

//       {/* LOWER SECTION */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
//         {/* FINANCIAL OVERVIEW */}
//         <div className="lg:col-span-2 bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
//           <div className="flex justify-between items-center mb-10">
//             <div>
//               <h2 className="text-[34px] font-bold text-[#111827]">
//                 Financial Overview
//               </h2>
//               <p className="text-gray-400 text-[16px] mt-2">
//                 School income analytics for the last 6 months
//               </p>
//             </div>
//             <div className="bg-[#eef2ff] text-[#4338ca] px-5 py-3 rounded-2xl font-semibold">
//               +18.2%
//             </div>
//           </div>

//           {/* GRAPH */}
//           <div className="relative h-[430px] bg-[#f8fafc] rounded-[30px] overflow-hidden">
//             <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,#d1d5db_1px,transparent_1px),linear-gradient(to_bottom,#d1d5db_1px,transparent_1px)] bg-[size:90px_90px]"></div>
//             <svg
//               className="absolute inset-0 w-full h-full"
//               viewBox="0 0 100 100"
//               preserveAspectRatio="none"
//             >
//               <path
//                 d="M0,75 C10,70 20,65 30,45 C40,20 50,15 60,65 C70,95 80,30 90,50 C95,60 100,92 100,92"
//                 fill="none"
//                 stroke="#111827"
//                 strokeWidth="1"
//               />
//               <circle cx="0" cy="75" r="1.5" fill="#111827" />
//               <circle cx="30" cy="45" r="1.5" fill="#111827" />
//               <circle cx="50" cy="15" r="1.5" fill="#111827" />
//               <circle cx="60" cy="65" r="1.5" fill="#111827" />
//               <circle cx="80" cy="30" r="1.5" fill="#111827" />
//               <circle cx="100" cy="92" r="1.5" fill="#111827" />
//             </svg>
//             <div className="absolute bottom-5 left-0 w-full flex justify-between px-10 text-gray-500 font-medium">
//               <span>Jan</span>
//               <span>Feb</span>
//               <span>Mar</span>
//               <span>Apr</span>
//               <span>May</span>
//               <span>Jun</span>
//             </div>
//           </div>
//         </div>

//         {/* ATTENDANCE */}
//         <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
//           <div className="mb-10">
//             <h2 className="text-[34px] font-bold text-[#111827]">
//               Attendance Today
//             </h2>
//             <p className="text-gray-400 text-[16px] mt-2">
//               Daily student attendance analytics
//             </p>
//           </div>

//           {/* DONUT */}
//           <div className="flex items-center justify-center">
//             <div className="relative w-[270px] h-[270px]">
//               <div
//                 className="w-full h-full rounded-full"
//                 style={{
//                   background: `
//                   conic-gradient(
//                     #10b981 0% 72%,
//                     #ef4444 72% 84%,
//                     #f59e0b 84% 100%
//                   )
//                   `,
//                 }}
//               >
//                 <div className="absolute inset-[35px] bg-white rounded-full flex flex-col items-center justify-center">
//                   <h1 className="text-[48px] font-bold text-[#111827]">72%</h1>
//                   <p className="text-gray-400 text-[16px]">Present</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* LEGEND */}
//           <div className="mt-10 flex flex-col gap-5">
//             <div className="flex justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded-full bg-green-500"></div>
//                 <span className="text-[16px]">Present</span>
//               </div>
//               <span className="font-bold">72%</span>
//             </div>
//             <div className="flex justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded-full bg-red-500"></div>
//                 <span className="text-[16px]">Absent</span>
//               </div>
//               <span className="font-bold">12%</span>
//             </div>
//             <div className="flex justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded-full bg-orange-400"></div>
//                 <span className="text-[16px]">Late</span>
//               </div>
//               <span className="font-bold">16%</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* RECENT STUDENTS & TEACHERS SECTION */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
//         {/* RECENT STUDENTS */}
//         <div className="bg-white rounded-2xl shadow-lg p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-2xl font-bold text-[#111827]">Recent Students</h2>
//             <span className="text-sm text-blue-600 font-medium">
//               Total: {students.length}
//             </span>
//           </div>
//           {students.length === 0 ? (
//             <p className="text-gray-500 text-center py-8">No students registered yet</p>
//           ) : (
//             <div className="space-y-3">
//               {students.slice(0, 5).map((student, idx) => (
//                 <div key={idx} className="border-b border-gray-100 pb-3 flex justify-between items-center">
//                   <div>
//                     <p className="font-semibold text-[#111827]">{student.name}</p>
//                     <p className="text-gray-400 text-sm">{student.email}</p>
//                   </div>
//                   <div className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
//                     Student
//                   </div>
//                 </div>
//               ))}
//               {students.length > 5 && (
//                 <p className="text-center text-gray-400 text-sm mt-3">
//                   +{students.length - 5} more students
//                 </p>
//               )}
//             </div>
//           )}
//         </div>

//         {/* RECENT TEACHERS */}
//         <div className="bg-white rounded-2xl shadow-lg p-6">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-2xl font-bold text-[#111827]">Recent Teachers</h2>
//             <span className="text-sm text-green-600 font-medium">
//               Total: {teachers.length}
//             </span>
//           </div>
//           {teachers.length === 0 ? (
//             <p className="text-gray-500 text-center py-8">No teachers registered yet</p>
//           ) : (
//             <div className="space-y-3">
//               {teachers.slice(0, 5).map((teacher, idx) => (
//                 <div key={idx} className="border-b border-gray-100 pb-3 flex justify-between items-center">
//                   <div>
//                     <p className="font-semibold text-[#111827]">{teacher.name}</p>
//                     <p className="text-gray-400 text-sm">{teacher.email}</p>
//                   </div>
//                   <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
//                     Teacher
//                   </div>
//                 </div>
//               ))}
//               {teachers.length > 5 && (
//                 <p className="text-center text-gray-400 text-sm mt-3">
//                   +{teachers.length - 5} more teachers
//                 </p>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;



import { useEffect, useState } from "react";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [attendance, setAttendance] = useState({ present: 0, absent: 0, late: 0 });

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    const savedTeachers = JSON.parse(localStorage.getItem("teachers")) || [];
    const savedAttendance = JSON.parse(localStorage.getItem("attendance")) || [];
    
    setStudents(savedStudents);
    setTeachers(savedTeachers);
    
    // Calculate today's attendance
    const today = new Date().toISOString().split("T")[0];
    const todayAttendance = savedAttendance.filter(a => a.date === today);
    
    setAttendance({
      present: todayAttendance.filter(a => a.status === 'present').length,
      absent: todayAttendance.filter(a => a.status === 'absent').length,
      late: todayAttendance.filter(a => a.status === 'late').length,
    });
  }, []);

  const total = students.length || 1;
  const presentPercent = Math.round((attendance.present / total) * 100);

  return (
    <div className="flex-1 bg-[#f4f5f9] min-h-screen p-8 ml-[260px]">
      {/* TOP */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-[42px] font-bold text-[#111827]">Dashboard</h1>
          <p className="text-gray-400 text-[17px] mt-2">Welcome back Admin User</p>
        </div>

        <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-2xl border border-gray-100">
          <div className="w-11 h-11 rounded-xl bg-[#edf2f7] flex items-center justify-center font-semibold">
            A
          </div>
          <div>
            <h3 className="font-semibold text-[15px]">Admin User</h3>
            <p className="text-gray-400 text-sm">Principal</p>
          </div>
        </div>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-[16px]">Total Students</p>
          <h1 className="text-[42px] font-bold mt-3 text-[#111827]">{students.length}</h1>
        </div>

        <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-[16px]">Total Teachers</p>
          <h1 className="text-[42px] font-bold mt-3 text-[#111827]">{teachers.length}</h1>
        </div>

        <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-[16px]">Revenue</p>
          <h1 className="text-[42px] font-bold mt-3 text-[#111827]">$140</h1>
        </div>
      </div>

      {/* LOWER SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {/* FINANCIAL OVERVIEW */}
        <div className="lg:col-span-2 bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-[34px] font-bold text-[#111827]">Financial Overview</h2>
              <p className="text-gray-400 text-[16px] mt-2">School income analytics for the last 6 months</p>
            </div>
            <div className="bg-[#eef2ff] text-[#4338ca] px-5 py-3 rounded-2xl font-semibold">+18.2%</div>
          </div>

          <div className="relative h-[430px] bg-[#f8fafc] rounded-[30px] overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,#d1d5db_1px,transparent_1px),linear-gradient(to_bottom,#d1d5db_1px,transparent_1px)] bg-[size:90px_90px]"></div>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,75 C10,70 20,65 30,45 C40,20 50,15 60,65 C70,95 80,30 90,50 C95,60 100,92 100,92" fill="none" stroke="#111827" strokeWidth="1"/>
              <circle cx="0" cy="75" r="1.5" fill="#111827" />
              <circle cx="30" cy="45" r="1.5" fill="#111827" />
              <circle cx="50" cy="15" r="1.5" fill="#111827" />
              <circle cx="60" cy="65" r="1.5" fill="#111827" />
              <circle cx="80" cy="30" r="1.5" fill="#111827" />
              <circle cx="100" cy="92" r="1.5" fill="#111827" />
            </svg>
            <div className="absolute bottom-5 left-0 w-full flex justify-between px-10 text-gray-500 font-medium">
              <span>Jan</span> <span>Feb</span> <span>Mar</span> <span>Apr</span> <span>May</span> <span>Jun</span>
            </div>
          </div>
        </div>

        {/* ATTENDANCE */}
        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
          <div className="mb-10">
            <h2 className="text-[34px] font-bold text-[#111827]">Attendance Today</h2>
            <p className="text-gray-400 text-[16px] mt-2">Daily student attendance analytics</p>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-[270px] h-[270px]">
              <div className="w-full h-full rounded-full" style={{
                background: `conic-gradient(#10b981 0% ${presentPercent}%, #ef4444 ${presentPercent}% ${presentPercent + (attendance.absent/total*100)}%, #f59e0b ${presentPercent + (attendance.absent/total*100)}% 100%)`
              }}>
                <div className="absolute inset-[35px] bg-white rounded-full flex flex-col items-center justify-center">
                  <h1 className="text-[48px] font-bold text-[#111827]">{presentPercent}%</h1>
                  <p className="text-gray-400 text-[16px]">Present</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5">
            <div className="flex justify-between">
              <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-green-500"></div><span>Present</span></div>
              <span className="font-bold">{attendance.present}</span>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-red-500"></div><span>Absent</span></div>
              <span className="font-bold">{attendance.absent}</span>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-orange-400"></div><span>Late</span></div>
              <span className="font-bold">{attendance.late}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT STUDENTS & TEACHERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Recent Students</h2>
          {students.length === 0 ? (
            <p className="text-gray-500">No students registered yet</p>
          ) : (
            students.slice(0, 5).map((student) => (
              <div key={student.id} className="border-b py-2">
                <p className="font-semibold">{student.name}</p>
                <p className="text-gray-500 text-sm">{student.email}</p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Recent Teachers</h2>
          {teachers.length === 0 ? (
            <p className="text-gray-500">No teachers registered yet</p>
          ) : (
            teachers.slice(0, 5).map((teacher) => (
              <div key={teacher.id} className="border-b py-2">
                <p className="font-semibold">{teacher.name}</p>
                <p className="text-gray-500 text-sm">{teacher.subject}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;