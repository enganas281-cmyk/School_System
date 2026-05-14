import React from 'react';

const EarningsChart = () => {
  const data = [60, 45, 80, 55, 90, 70, 85, 65, 75, 50, 95, 70];

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-lg font-bold text-[#334155]">Total Earnings</h3>
        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-tighter">
          <span className="flex items-center gap-1.5 text-slate-600">
            <div className="w-2.5 h-2.5 bg-[#334155] rounded-full"></div> Earnings
          </span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full"></div> Expense
          </span>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between px-2 border-b border-slate-100 gap-2">
        {data.map((h, i) => (
          <div key={i} className="flex gap-1 items-end w-full max-w-[24px] group relative">
            {/* Tooltip on hover */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#334155] text-white text-[10px] py-1 px-2 rounded hidden group-hover:block whitespace-nowrap z-10">
              ${h}k
            </div>
            {/* Earnings Bar */}
            <div style={{ height: `${h}%` }} className="w-2.5 bg-[#334155] rounded-t-md transition-all duration-300 group-hover:bg-blue-600"></div>
            {/* Expense Bar */}
            <div style={{ height: `${h / 1.6}%` }} className="w-2.5 bg-yellow-400 rounded-t-md opacity-80"></div>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-4 px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
};

export default EarningsChart;