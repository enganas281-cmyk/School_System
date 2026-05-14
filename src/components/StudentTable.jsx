import React from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';

const StudentTable = () => {
  const students = [
    { id: '4278', name: 'Axmed Cali', class: '6th Class', status: 'Active', color: 'bg-emerald-500' },
    { id: '2347', name: 'Sahra Jaamac', class: '8th Class', status: 'Active', color: 'bg-emerald-500' },
    { id: '5940', name: 'Cumar Nuur', class: '5th Class', status: 'Inactive', color: 'bg-red-500' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 text-[10px] uppercase tracking-[0.2em] border-b border-slate-50">
            <th className="pb-4 font-bold">Student Name</th>
            <th className="pb-4 font-bold">ID Number</th>
            <th className="pb-4 font-bold">Standard</th>
            <th className="pb-4 font-bold">Rank</th>
            <th className="pb-4 text-right font-bold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {students.map((st, i) => (
            <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
              <td className="py-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200"></div>
                  <span className="font-bold text-slate-700">{st.name}</span>
                </div>
              </td>
              <td className="py-5 text-slate-400 font-mono text-xs">{st.id}</td>
              <td className="py-5 text-slate-500 font-medium">{st.class}</td>
              <td className="py-5">
                <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${st.color} w-[85%]`}></div>
                </div>
              </td>
              <td className="py-5 text-right">
                <div className="flex justify-end gap-2">
                  <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"><Eye size={16}/></button>
                  <button className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-lg"><Edit size={16}/></button>
                  <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16}/></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;