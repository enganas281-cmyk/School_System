import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

const Exams = () => {
  const results = [
    { student: 'Axmed Cali', subject: 'Math', score: '95/100', grade: 'A+', status: 'Passed' },
    { student: 'Faadumo Jaamac', subject: 'Biology', score: '88/100', grade: 'A', status: 'Passed' },
    { student: 'Cumar Rashiid', subject: 'Physics', score: '42/100', grade: 'F', status: 'Failed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-[#334155]">Natiijooyinka Imtixaanka</h2>
        <div className="flex gap-3">
           <button className="bg-white text-slate-600 px-6 py-3 rounded-2xl font-bold shadow-sm border border-slate-100">Print Results</button>
           <button className="bg-[#334155] text-white px-6 py-3 rounded-2xl font-bold shadow-lg">+ Add Result</button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="text-left text-slate-400 text-xs uppercase tracking-widest border-b border-slate-50">
              <th className="pb-4">Ardayga</th>
              <th className="pb-4">Maaddada</th>
              <th className="pb-4">Score</th>
              <th className="pb-4">Grade</th>
              <th className="pb-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {results.map((res, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-5 font-bold text-slate-700">{res.student}</td>
                <td className="py-5 text-slate-500 font-medium">{res.subject}</td>
                <td className="py-5 font-mono font-bold text-blue-600">{res.score}</td>
                <td className="py-5 font-black text-slate-800">{res.grade}</td>
                <td className="py-5">
                  <div className={`mx-auto w-24 py-1.5 rounded-full text-[10px] font-black uppercase text-center ${
                    res.status === 'Passed' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {res.status}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Exams;