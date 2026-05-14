import React from 'react';
import { DollarSign, Download } from 'lucide-react';

const Payments = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black text-[#334155]">Maamulka Lacagaha</h2>
      
      <div className="bg-[#334155] p-8 rounded-[2.5rem] text-white flex justify-between items-center">
        <div>
          <p className="opacity-60 text-sm font-medium uppercase">Total Revenue</p>
          <h1 className="text-4xl font-black mt-1">$142,500.00</h1>
        </div>
        <button className="bg-yellow-400 text-[#334155] px-8 py-4 rounded-2xl font-black shadow-xl shadow-yellow-400/20">
          Download Report
        </button>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm">
        <h3 className="font-bold mb-6">Recent Payments</h3>
        <div className="space-y-4">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><DollarSign size={20}/></div>
                <div>
                  <p className="font-bold text-slate-800">Student Fee - Grade 12</p>
                  <p className="text-xs text-slate-400">14 May 2026</p>
                </div>
              </div>
              <p className="font-black text-emerald-500">+$45.00</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Payments;