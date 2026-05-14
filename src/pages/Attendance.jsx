import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Attendance() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [savedAttendance, setSavedAttendance] = useState([]);

  // Load students from localStorage
  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);

    // Load saved attendance for today
    const allAttendance = JSON.parse(localStorage.getItem("attendance")) || [];
    const todayAttendance = allAttendance.filter(a => a.date === date);
    setSavedAttendance(todayAttendance);

    // Pre-fill attendance if exists
    const attendanceMap = {};
    todayAttendance.forEach(record => {
      attendanceMap[record.studentId] = record.status;
    });
    setAttendance(attendanceMap);
  }, [date]);

  const handleAttendanceChange = (studentId, status) => {
    setAttendance({
      ...attendance,
      [studentId]: status,
    });
  };

  const handleSubmit = () => {
    const allAttendance = JSON.parse(localStorage.getItem("attendance")) || [];
    
    // Remove existing attendance for today
    const filteredAttendance = allAttendance.filter(a => a.date !== date);
    
    // Add new attendance records
    const newAttendance = Object.keys(attendance).map(studentId => ({
      studentId: parseInt(studentId),
      date: date,
      status: attendance[studentId],
      timestamp: new Date().toISOString(),
    }));
    
    const updatedAttendance = [...filteredAttendance, ...newAttendance];
    localStorage.setItem("attendance", JSON.stringify(updatedAttendance));
    
    setSavedAttendance(newAttendance);
    alert(`Attendance saved for ${date}!`);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'present': return 'bg-green-500';
      case 'absent': return 'bg-red-500';
      case 'late': return 'bg-orange-500';
      default: return 'bg-gray-300';
    }
  };

  const stats = {
    present: savedAttendance.filter(a => a.status === 'present').length,
    absent: savedAttendance.filter(a => a.status === 'absent').length,
    late: savedAttendance.filter(a => a.status === 'late').length,
    total: students.length,
  };

  return (
    <div className="flex-1 bg-[#f4f5f9] min-h-screen p-8 ml-[260px]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-[42px] font-bold text-[#111827]">Attendance Management</h1>
          <p className="text-gray-400 text-[17px] mt-2">
            Mark student attendance for today
          </p>
        </div>

        {/* Date Selector & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <label className="block text-gray-600 mb-2">Select Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-300"
            />
          </div>
          <div className="bg-green-50 rounded-2xl p-6">
            <p className="text-green-600 text-sm">Present</p>
            <p className="text-3xl font-bold text-green-700">{stats.present}</p>
          </div>
          <div className="bg-red-50 rounded-2xl p-6">
            <p className="text-red-600 text-sm">Absent</p>
            <p className="text-3xl font-bold text-red-700">{stats.absent}</p>
          </div>
          <div className="bg-orange-50 rounded-2xl p-6">
            <p className="text-orange-600 text-sm">Late</p>
            <p className="text-3xl font-bold text-orange-700">{stats.late}</p>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Student Attendance</h2>
          
          {students.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No students registered yet. Please add students first.
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-8">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50">
                    <div>
                      <p className="font-semibold">{student.name}</p>
                      <p className="text-sm text-gray-500">{student.email}</p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleAttendanceChange(student.id, 'present')}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          attendance[student.id] === 'present'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-green-100'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleAttendanceChange(student.id, 'absent')}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          attendance[student.id] === 'absent'
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-red-100'
                        }`}
                      >
                        Absent
                      </button>
                      <button
                        onClick={() => handleAttendanceChange(student.id, 'late')}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          attendance[student.id] === 'late'
                            ? 'bg-orange-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-orange-100'
                        }`}
                      >
                        Late
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Save Attendance for {date}
              </button>
            </>
          )}
        </div>

        {/* Recent Attendance Records */}
        {savedAttendance.length > 0 && (
          <div className="mt-8 bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Today's Attendance Summary</h2>
            <div className="space-y-2">
              {savedAttendance.map((record) => {
                const student = students.find(s => s.id === record.studentId);
                return (
                  <div key={record.studentId} className="flex justify-between items-center p-3 border-b">
                    <span>{student?.name || 'Unknown'}</span>
                    <span className={`px-3 py-1 rounded-full text-white text-sm ${getStatusColor(record.status)}`}>
                      {record.status.toUpperCase()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Attendance;