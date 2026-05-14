import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const EventCalendar = () => {
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  
  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-[#334155]">Events Calendar</h3>
        <div className="flex gap-2">
          <button className="p-1.5 hover:bg-slate-50 rounded-lg"><ChevronLeft size={16}/></button>
          <button className="p-1.5 hover:bg-slate-50 rounded-lg"><ChevronRight size={16}/></button>
        </div>
      </div>

      {/* Featured Event Card */}
      <div className="bg-[#334155] text-white p-5 rounded-3xl mb-8 relative overflow-hidden shadow-xl shadow-slate-200">
        <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest">08 Jan 2023</p>
        <p className="text-sm font-bold mt-1 leading-tight">School Annual<br/>Function</p>
        <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20" size={32} />
        <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-white/10 rounded-full"></div>
      </div>

      <p className="text-center text-xs font-black text-slate-700 mb-4 uppercase tracking-tighter">January 2023</p>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-y-2">
        {days.map(d => (
          <span key={d} className="text-[10px] font-black text-slate-300 text-center mb-2 uppercase">{d}</span>
        ))}
        {Array.from({ length: 31 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className={`w-8 h-8 flex items-center justify-center text-[11px] font-bold rounded-xl transition-all cursor-pointer
              ${i + 1 === 8 ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' : 'text-slate-600 hover:bg-slate-50'}
              ${i + 1 === 19 ? 'bg-yellow-400 text-[#334155]' : ''}
              ${i + 1 === 27 ? 'bg-red-400 text-white' : ''}
            `}>
              {i + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventCalendar;