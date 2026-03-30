import React, { useState, useMemo } from "react";
import { FaCheckCircle, FaEye } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Attendance = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "John Okafor",
      class: "Primary 2",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      status: "",
    },
    {
      id: 2,
      name: "Ada Nwosu",
      class: "Primary 3",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      status: "",
    },
    {
      id: 3,
      name: "Chinedu Obi",
      class: "Primary 2",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      status: "",
    },
  ]);

  const classes = ["Primary 2", "Primary 3"];

  const [selectedClass, setSelectedClass] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  // ✅ Mark Present
  const markPresent = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: "Present" } : s
      )
    );
  };

  // ❌ Mark Absent
  const markAbsent = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: "Absent" } : s
      )
    );
  };

  // ✅ SAVE ATTENDANCE
  const handleSaveAttendance = () => {
    const classStudents = students.filter(
      (s) => s.class === selectedClass
    );

    const unmarked = classStudents.filter((s) => !s.status);

    if (unmarked.length > 0) {
      alert("Please mark all students before saving.");
      return;
    }

    // 👉 Replace this with API call later
    console.log("Saved Attendance:", classStudents);

    alert(`Attendance for ${selectedClass} saved successfully ✅`);
  };

  // 🔍 FILTER + SORT
  const filteredStudents = useMemo(() => {
    let data = [...students];

    if (selectedClass) {
      data = data.filter((s) => s.class === selectedClass);
    }

    if (search) {
      data = data.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    data.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "class") return a.class.localeCompare(b.class);
      return 0;
    });

    return data;
  }, [students, selectedClass, search, sort]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Attendance Management</h2>
        <p className="text-sm text-gray-500">
          Mark student attendance by selecting present or absent
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* LEFT - STUDENTS */}
        <div className="flex-1">
          {/* SEARCH + SORT + SAVE */}
          <div className="flex flex-col md:flex-row gap-3 mb-4 justify-between">
            <div className="flex gap-3 w-full">
              <input
                type="text"
                placeholder="Search student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 rounded w-full"
              />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border p-2 rounded"
              >
                <option value="name">Sort by Name</option>
                <option value="class">Sort by Class</option>
              </select>
            </div>

            {/* ✅ SAVE BUTTON */}
            {selectedClass && (
              <button
                onClick={handleSaveAttendance}
                className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition"
              >
                Save {selectedClass}
              </button>
            )}
          </div>

          {/* STUDENT LIST */}
          <div className="bg-white rounded-xl shadow p-4 space-y-4">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={student.image}
                    alt="student"
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-gray-500">
                      {student.class}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex items-center gap-4 text-xl">
                  {/* 👁 VIEW */}
                  <button
                    onClick={() =>
                      navigate(`/view-attendance`, {
                        state: student,
                      })
                    }
                    className="text-blue-500 hover:scale-110 transition"
                  >
                    <FaEye />
                  </button>

                  {/* ✅ PRESENT */}
                  <button
                    onClick={() => markPresent(student.id)}
                    className={`${
                      student.status === "Present"
                        ? "text-green-600"
                        : "text-gray-400"
                    }`}
                  >
                    <FaCheckCircle />
                  </button>

                  {/* ❌ ABSENT */}
                  <button
                    onClick={() => markAbsent(student.id)}
                    className={`${
                      student.status === "Absent"
                        ? "text-red-600"
                        : "text-gray-400"
                    }`}
                  >
                    <IoCloseCircle />
                  </button>
                </div>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <p className="text-center text-gray-500">
                No students found
              </p>
            )}
          </div>
        </div>

        {/* RIGHT - CLASSES */}
        <div className="w-full md:w-1/4">
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-3 border-b pb-2">
              Your Classes
            </h3>

            <div className="space-y-2">
              {classes.map((cls) => (
                <button
                  key={cls}
                  onClick={() => setSelectedClass(cls)}
                  className={`w-full text-left p-2 rounded ${
                    selectedClass === cls
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  {cls}
                </button>
              ))}

              <button
                onClick={() => setSelectedClass("")}
                className="w-full text-left p-2 rounded bg-gray-300"
              >
                All Classes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-10 bg-white p-4 rounded-xl shadow text-sm text-gray-600">
        <h3 className="font-semibold mb-2">About Attendance System</h3>
        <p>
          This attendance module allows teachers and administrators to
          efficiently track student presence across different classes.
          By marking students as present or absent, schools can maintain
          accurate records, monitor participation, and improve academic
          accountability.
        </p>
      </div>
    </div>
  );
};

export default Attendance;