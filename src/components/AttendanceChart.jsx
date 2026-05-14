import React from 'react';

const AttendanceChart = () => {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm flex flex-col items-center">
      <h3 className="text-lg font-bold text-[#334155] w-full mb-8">Attendance</h3>
      
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Outer Circle (Students) */}
        <svg className="w-full h-full -rotate-90">
          <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
          <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
            strokeDasharray={440} strokeDashoffset={440 - (440 * 84) / 100}
            className="text-[#334155] stroke-round transition-all duration-1000" />
        </svg>
        
        {/* Inner Circle (Teachers) */}
        <div className="absolute w-28 h-28">
          <svg className="w-full h-full -rotate-90">
            <circle cx="56" cy="56" r="45" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
            <circle cx="56" cy="56" r="45" stroke="currentColor" strokeWidth="10" fill="transparent"
              strokeDasharray={283} strokeDashoffset={283 - (283 * 91) / 100}
              className="text-yellow-400 stroke-round transition-all duration-1000" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mt-10 w-full">
        <div className="text-center">
          <p className="text-2xl font-black text-[#334155]">84%</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">Students</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-black text-yellow-500">91%</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">Teachers</p>
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;