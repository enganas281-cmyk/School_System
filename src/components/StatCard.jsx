import React from 'react';

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm flex items-center gap-5 border border-slate-50">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-2xl shadow-inner`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black text-[#334155] mt-0.5">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;