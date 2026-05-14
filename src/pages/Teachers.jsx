import React from "react";

// Tani waa xogta macallimiinta ee cusub
const teachersList = [
  { id: 1, name: "Dr. Ahmed Cali", subject: "ICT & Programming", status: "Active" },
  { id: 2, name: "Eng. Maxamed Nuur", subject: "Web Development", status: "Active" },
  { id: 3, name: "Ustaad Jaamac", subject: "Database Design", status: "Active" },
];

export default function Teachers() {
  return (
    <div className="text-white p-6">
      <h1 className="text-3xl font-bold mb-8">Teachers Management</h1>
      
      <div className="grid gap-4">
        {teachersList.map((teacher) => (
          <div 
            key={teacher.id} 
            className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between items-center hover:bg-white/10 transition-all shadow-lg backdrop-blur-sm"
          >
            <div className="flex items-center gap-4">
              {/* Sawir yar oo meel dhexaad ah (Initial Name) */}
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500 font-bold text-xl border border-orange-500/30">
                {teacher.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{teacher.name}</h3>
                <p className="text-[#9ba7c2] text-sm">{teacher.subject}</p>
              </div>
            </div>
            {/* Status-ka Macallinka */}
            <span className="px-4 py-1 rounded-full text-[12px] bg-green-500/20 text-green-400 border border-green-500/30">
              {teacher.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}





// import React from 'react';

// const teachersData = [
//   { id: 1, name: "Dr. Cali Axmed", subject: "Mathematics", email: "cali@school.com" },
//   { id: 2, name: "Faadumo Jaamac", subject: "Science", email: "faadumo@school.com" },
//   { id: 3, name: "Maxamed Nuur", subject: "History", email: "maxamed@school.com" },
// ];

// export default function Teachers() {
//   return (
//     <div className="p-8">
//       <h2 className="text-3xl font-bold mb-6">Teachers List</h2>
      
//       {/* Glassy Card Container */}
//       <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-xl">
//         <table className="w-full text-left">
//           <thead>
//             <tr className="border-b border-white/10 text-[#9ba7c2]">
//               <th className="py-4 px-4">Name</th>
//               <th className="py-4 px-4">Subject</th>
//               <th className="py-4 px-4">Email</th>
//               <th className="py-4 px-4">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {teachersData.map((teacher) => (
//               <tr key={teacher.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
//                 <td className="py-4 px-4 font-semibold">{teacher.name}</td>
//                 <td className="py-4 px-4 text-[#9ba7c2]">{teacher.subject}</td>
//                 <td className="py-4 px-4 text-[#9ba7c2]">{teacher.email}</td>
//                 <td className="py-4 px-4">
//                   <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs">
//                     Active
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }




// import React from "react";

// const teachersList = [
//   { id: 1, name: "Dr. Ahmed Cali", subject: "ICT & Programming", status: "Active" },
//   { id: 2, name: "Eng. Maxamed Nuur", subject: "Web Development", status: "Active" },
//   { id: 3, name: "Ustaad Jaamac", subject: "Database Design", status: "On Leave" },
// ];

// export default function Teachers() {
//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-8">Teachers Management</h1>
      
//       <div className="grid gap-4">
//         {teachersList.map((teacher) => (
//           <div 
//             key={teacher.id} 
//             className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between items-center hover:bg-white/10 transition-all"
//           >
//             <div>
//               <h3 className="text-lg font-semibold">{teacher.name}</h3>
//               <p className="text-[#9ba7c2]">{teacher.subject}</p>
//             </div>
//             <span className={`px-4 py-1 rounded-full text-xs ${
//               teacher.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
//             }`}>
//               {teacher.status}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }