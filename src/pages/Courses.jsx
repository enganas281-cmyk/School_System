import React from 'react';
import { Book, Clock, Users } from 'lucide-react';

const Courses = () => {
  const courses = [
    { name: 'Mathematics', teacher: 'Dr. Cali Maxamed', students: '120', time: '08:00 AM', color: 'bg-blue-500' },
    { name: 'Biology', teacher: 'Xalimo Jaamac', students: '85', time: '10:30 AM', color: 'bg-emerald-500' },
    { name: 'Physics', teacher: 'Eng. Axmed Nuur', students: '94', time: '01:00 PM', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-[#334155]">Maadooyinka</h2>
        <button className="bg-[#334155] text-white px-6 py-3 rounded-2xl font-bold">+ Maaddo Cusub</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <div key={i} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-50 relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-2 h-full ${course.color}`}></div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{course.name}</h3>
            <p className="text-sm text-slate-400 mb-6 font-medium">Instructor: {course.teacher}</p>
            
            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
              <div className="flex items-center gap-2 text-slate-500">
                <Users size={16} />
                <span className="text-xs font-bold">{course.students} Arday</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Clock size={16} />
                <span className="text-xs font-bold">{course.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;