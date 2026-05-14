import React from 'react';
import { DollarSign, ArrowUpRight, ArrowDownLeft, CreditCard } from 'lucide-react';

const Finances = () => {
  const transactions = [
    { id: 'TX-001', student: 'Axmed Cali', amount: '$45', date: '2026-05-12', type: 'Income' },
    { id: 'TX-002', student: 'Faadumo Jaamac', amount: '$45', date: '2026-05-13', type: 'Income' },
    { id: 'TX-003', student: 'Korontada', amount: '$120', date: '2026-05-14', type: 'Expense' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Maamulka Lacagaha</h1>
          <p className="text-slate-400 mt-1">La soco dakhliga iyo kharashka dugsiga.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/20">
          <DollarSign size={18} /> Qaado Lacag Cusub
        </button>
      </div>

      {/* Finance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-[2rem] border-emerald-500/20 bg-emerald-500/5">
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-sm">Dakhliga Bishan</p>
            <ArrowUpRight className="text-emerald-400" />
          </div>
          <h2 className="text-3xl font-bold mt-2 text-emerald-400">$4,250.00</h2>
        </div>
        
        <div className="glass-card p-6 rounded-[2rem] border-red-500/20 bg-red-500/5">
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-sm">Kharashka Baxay</p>
            <ArrowDownLeft className="text-red-400" />
          </div>
          <h2 className="text-3xl font-bold mt-2 text-red-400">$840.00</h2>
        </div>

        <div className="glass-card p-6 rounded-[2rem] border-blue-500/20 bg-blue-500/5">
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-sm">Net Profit</p>
            <CreditCard className="text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold mt-2 text-blue-400">$3,410.00</h2>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h3 className="text-xl font-bold">Dhaqdhaqaaqa Xisaabta</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-white/5 text-slate-400 text-xs uppercase">
            <tr>
              <th className="p-5">ID</th>
              <th className="p-5">Sharaxaad</th>
              <th className="p-5">Taariikh</th>
              <th className="p-5 text-right">Lacagta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-white/[0.02]">
                <td className="p-5 font-mono text-sm text-blue-400">{tx.id}</td>
                <td className="p-5">
                  <p className="font-bold">{tx.student}</p>
                  <p className="text-xs text-slate-500">{tx.type}</p>
                </td>
                <td className="p-5 text-slate-400">{tx.date}</td>
                <td className={`p-5 text-right font-bold ${tx.type === 'Income' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {tx.type === 'Income' ? '+' : '-'}{tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finances;