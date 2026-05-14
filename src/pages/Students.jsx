import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // LOAD
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students"));
    if (saved) setStudents(saved);
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // IMAGE TO BASE64
  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  };

  // ADD / UPDATE
  const handleSave = () => {
    if (!name || !className) return;

    if (editId) {
      setStudents(
        students.map((s) =>
          s.id === editId
            ? { ...s, name, className, parentName, phone, image }
            : s
        )
      );

      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        className,
        parentName,
        phone,
        image,
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setClassName("");
    setParentName("");
    setPhone("");
    setImage("");
  };

  // DELETE
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // EDIT
  const handleEdit = (student) => {
    setName(student.name);
    setClassName(student.className);
    setParentName(student.parentName);
    setPhone(student.phone);
    setImage(student.image);
    setEditId(student.id);
  };

  // FILTER SEARCH
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-4">Students Management</h1>

      {/* SEARCH */}
      <input
        placeholder="Search student..."
        className="border p-3 rounded-xl w-full mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">

        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Student Name" className="border p-2 rounded" />

        <input value={className} onChange={(e) => setClassName(e.target.value)} placeholder="Class" className="border p-2 rounded" />

        <input value={parentName} onChange={(e) => setParentName(e.target.value)} placeholder="Parent Name" className="border p-2 rounded" />

        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="border p-2 rounded" />

        <input type="file" onChange={handleImage} className="border p-2 rounded" />

        <button onClick={handleSave} className="bg-blue-600 text-white p-2 rounded">
          {editId ? "Update Student" : "Add Student"}
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white p-4 rounded-xl shadow">

        {filtered.map((s) => (
          <div key={s.id} className="flex items-center justify-between border-b py-3">

            <div className="flex items-center gap-3">
              {s.image && (
                <img src={s.image} className="w-12 h-12 rounded-full" />
              )}

              <div>
                <h2 className="font-bold">{s.name}</h2>
                <p className="text-sm text-gray-500">Class: {s.className}</p>
                <p className="text-sm text-gray-500">Parent: {s.parentName}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => handleEdit(s)} className="bg-yellow-500 px-3 py-1 rounded text-white">
                Edit
              </button>

              <button onClick={() => handleDelete(s.id)} className="bg-red-500 px-3 py-1 rounded text-white">
                Delete
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Students;