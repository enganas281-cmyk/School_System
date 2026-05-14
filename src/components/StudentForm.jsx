import React from 'react';

const StudentForm = () => {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Full Name</label>
          <input type="text" className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" placeholder="e.g. Axmed Cali" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Class</label>
          <select className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none">
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </select>
        </div>
      </div>
      <button className="w-full bg-[#334155] text-white font-black py-4 rounded-2xl shadow-lg shadow-slate-400/20 hover:scale-[1.01] active:scale-[0.98] transition-all">
        Save Student
      </button>
    </form>
  );
};

export default StudentForm;