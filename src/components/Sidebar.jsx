// // import React from 'react';
// // import { LayoutDashboard, Users, GraduationCap, Wallet, Settings, LogOut } from 'lucide-react';

// // const Sidebar = () => {
// //   const menuItems = [
// //     { name: 'Dashboard', icon: <LayoutDashboard size={20} />, active: true },
// //     { name: 'Ardayda', icon: <Users size={20} />, active: false },
// //     { name: 'Macalimiinta', icon: <GraduationCap size={20} />, active: false },
// //     { name: 'Lacagaha', icon: <Wallet size={20} />, active: false },
// //     { name: 'Settings', icon: <Settings size={20} />, active: false },
// //   ];

// //   return (
// //     <div className="w-64 h-screen bg-slate-950 border-r border-white/5 flex flex-col p-6">
// //       <div className="flex items-center gap-3 mb-10 px-2">
// //         <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">A</div>
// //         <h1 className="text-xl font-bold text-white tracking-tight">AQOOMBIL</h1>
// //       </div>

// //       <nav className="flex-1 space-y-2">
// //         {menuItems.map((item) => (
// //           <button 
// //             key={item.name}
// //             className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
// //               item.active 
// //               ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
// //               : 'text-slate-400 hover:bg-white/5 hover:text-white'
// //             }`}
// //           >
// //             {item.icon}
// //             <span className="font-medium text-sm">{item.name}</span>
// //           </button>
// //         ))}
// //       </nav>

// //       <div className="mt-auto border-t border-white/5 pt-6">
// //         <button className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
// //           <LogOut size={20} />
// //           <span className="font-medium text-sm">Kabax</span>
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Sidebar;


// import React from 'react';
// import { 
//   LayoutDashboard, 
//   Users, 
//   UserSquare2, 
//   UserCheck, 
//   BookOpen, 
//   GraduationCap, 
//   Wallet, 
//   Settings, 
//   LogOut 
// } from 'lucide-react';

// const Sidebar = () => {
//   const menuItems = [
//     { name: 'Dashboard', icon: <LayoutDashboard size={20} />, active: true },
//     { name: 'Students', icon: <Users size={20} />, active: false },
//     { name: 'Teachers', icon: <UserSquare2 size={20} />, active: false },
//     { name: 'Attendance', icon: <UserCheck size={20} />, active: false },
//     { name: 'Courses', icon: <BookOpen size={20} />, active: false },
//     { name: 'Exam', icon: <GraduationCap size={20} />, active: false },
//     { name: 'Payment', icon: <Wallet size={20} />, active: false },
//   ];

//   return (
//     <div className="w-72 h-[95vh] bg-[#334155] m-4 rounded-[2rem] flex flex-col py-8 shadow-2xl">
//       {/* Logo Section */}
//       <div className="flex items-center gap-3 mb-12 px-8">
//         <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
//           <span className="text-yellow-400 text-2xl font-black">S</span>
//         </div>
//         <h1 className="text-xl font-bold text-white tracking-widest uppercase">School</h1>
//       </div>

//       {/* Navigation Links */}
//       <nav className="flex-1 space-y-1 px-4">
//         {menuItems.map((item) => (
//           <button 
//             key={item.name}
//             className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
//               item.active 
//               ? 'bg-white text-[#334155] shadow-lg font-bold' 
//               : 'text-slate-300 hover:bg-white/5 hover:text-white'
//             }`}
//           >
//             <span>{item.icon}</span>
//             <span className="text-[14px] font-medium">{item.name}</span>
//           </button>
//         ))}
//       </nav>

//       {/* Settings & Logout */}
//       <div className="mt-auto space-y-1 px-4 border-t border-white/5 pt-6">
//         <button className="w-full flex items-center gap-4 px-6 py-4 text-slate-300 hover:text-white transition-all">
//           <Settings size={20} />
//           <span className="text-[14px] font-medium">Settings</span>
//         </button>
        
//         <button className="w-full flex items-center gap-4 px-6 py-4 text-slate-300 hover:text-red-400 transition-all">
//           <LogOut size={20} />
//           <span className="text-[14px] font-medium">Logout</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;




// ================= components/Sidebar.jsx =================

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserCheck,
  BookOpen,
  FileText,
  Wallet,
  Users,
  GraduationCap,
  Settings,
  CreditCard,
  LogOut,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Students", path: "/students", icon: GraduationCap },
  { title: "Teachers", path: "/teachers", icon: Users },
  { title: "Attendance", path: "/attendance", icon: UserCheck },
  { title: "Courses", path: "/courses", icon: BookOpen },
  { title: "Exams", path: "/exams", icon: FileText },
  { title: "Finances", path: "/finances", icon: Wallet },
  { title: "Payments", path: "/payments", icon: CreditCard },
  { title: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="w-[260px] h-screen bg-gradient-to-b from-[#071320] to-[#0d1b35] text-white flex flex-col justify-between border-r border-[#1d2d4f] fixed left-0 top-0">
      
      <div>
        {/* LOGO SECTION */}
        <div className="h-[75px] flex items-center px-6 border-b border-[#1d2d4f]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-black font-bold text-lg shadow-lg">
              S
            </div>
            <div>
              <h1 className="text-[20px] font-bold tracking-wide">SCHOOL</h1>
              <p className="text-[#9ba7c2] text-[12px]">Management System</p>
            </div>
          </div>
        </div>

        {/* MAIN MENU */}
        <div className="mt-4 px-3 flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-160px)] scrollbar-hide">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? "bg-orange-500 text-white shadow-md"
                      : "text-[#c2cadb] hover:bg-[#13233f] hover:text-white"
                  }`
                }
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10">
                  <Icon size={18} />
                </div>
                <span className="text-[14px] font-medium">{item.title}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* BOTTOM SECTION - LOGOUT ONLY */}
      <div className="p-3 border-t border-[#1d2d4f]">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#c2cadb] hover:bg-red-500 hover:text-white transition-all duration-200 group">
          {/* Icon-ka Logout oo u eg kuwa kale */}
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/20">
            <LogOut size={18} />
          </div>
          {/* Qoraalka Logout oo White noqonaya hover-ka */}
          <span className="text-[14px] font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}