import React, { useState, useMemo } from "react";
import { FaEye, FaEnvelope } from "react-icons/fa";
import logo from "../assets/schoollogo.png";

const SenToParents = () => {
  const [date] = useState(new Date().toLocaleDateString());

  const [students, setStudents] = useState([
    {
      id: "STU001",
      name: "John Doe",
      className: "JSS1",
      term: "First",
      email: "parent1@email.com",
      sent: false,
      results: [
        {
          subject: "Math",
          score: 80,
          assignment: 85,
          attendance: "90%",
        },
        {
          subject: "English",
          score: 75,
          assignment: 70,
          attendance: "95%",
        },
      ],
    },
    {
      id: "STU002",
      name: "Jane Smith",
      className: "SS1",
      term: "Second",
      email: "parent2@email.com",
      sent: false,
      results: [
        {
          subject: "Math",
          score: 65,
          assignment: 60,
          attendance: "80%",
        },
        {
          subject: "English",
          score: 70,
          assignment: 75,
          attendance: "85%",
        },
      ],
    },
  ]);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const viewStudent = (student) => setSelectedStudent(student);
  const closeModal = () => setSelectedStudent(null);

  const sendToParent = (studentId) => {
    const updated = students.map((stu) =>
      stu.id === studentId ? { ...stu, sent: true } : stu
    );
    setStudents(updated);
    alert("Report sent successfully!");
  };

  // SEARCH + SORT
  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students.filter((stu) =>
      `${stu.name} ${stu.id} ${stu.className} ${stu.term}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return filtered.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "id") return a.id.localeCompare(b.id);
      if (sortBy === "class") return a.className.localeCompare(b.className);
      if (sortBy === "term") return a.term.localeCompare(b.term);
      return 0;
    });
  }, [students, search, sortBy]);

  // GRADE FUNCTION
  const getGrade = (score) => {
    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 40) return "D";
    return "F";
  };

  // PERFORMANCE FUNCTION
  const getPerformance = (score) => {
    if (score >= 80) return "Very Good";
    if (score >= 60) return "Good";
    if (score >= 50) return "Average";
    if (score >= 40) return "Fair";
    return "Poor";
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h2 className="text-2xl font-bold mb-4">Students Result Portal</h2>

      {/* SEARCH + SORT */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded w-full md:w-48"
        >
          <option value="name">Sort by Name</option>
          <option value="id">Sort by ID</option>
          <option value="class">Sort by Class</option>
          <option value="term">Sort by Term</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Class</th>
              <th className="p-3">Term</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedStudents.map((student) => (
              <tr key={student.id} className="border-t">
                <td className="p-3">{student.id}</td>
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.className}</td>
                <td className="p-3">{student.term}</td>
                <td className="p-3">
                  {student.sent ? (
                    <span className="text-green-600 font-semibold">Sent</span>
                  ) : (
                    <span className="text-yellow-600 font-semibold">Pending</span>
                  )}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => viewStudent(student)}
                    className="text-blue-600 flex items-center gap-2"
                  >
                    <FaEye /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL REPORT CARD */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white w-full max-w-3xl rounded-xl shadow-xl overflow-hidden">

            {/* HEADER */}
            <div className="text-center border-b p-4">
              <h1 className="text-xl font-bold uppercase">
                Your School Name
              </h1>

              <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
                <p>School No: 001</p>
                <img className="w-24 h-12 object-contain" src={logo} alt="logo" />
                <p>Date: {date}</p>
              </div>
            </div>

            {/* STUDENT INFO */}
            <div className="p-4 grid grid-cols-2 gap-2 text-sm border-b">
              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>ID:</strong> {selectedStudent.id}</p>
              <p><strong>Class:</strong> {selectedStudent.className}</p>
              <p><strong>Term:</strong> {selectedStudent.term}</p>
            </div>

            {/* RESULTS TABLE */}
            <div className="p-4">
              <h3 className="font-semibold mb-2">Academic Report</h3>

              <table className="w-full text-sm border">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Subject</th>
                    <th className="p-2 text-center">Score</th>
                    <th className="p-2 text-center">Grade</th>
                    <th className="p-2 text-center">Assignment</th>
                    <th className="p-2 text-center">Attendance</th>
                    <th className="p-2 text-center">Performance</th>
                  </tr>
                </thead>

                <tbody>
                  {selectedStudent.results.map((res, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-2">{res.subject}</td>
                      <td className="p-2 text-center">{res.score}</td>
                      <td className="p-2 text-center font-semibold">
                        {getGrade(res.score)}
                      </td>
                      <td className="p-2 text-center">{res.assignment}</td>
                      <td className="p-2 text-center">{res.attendance}</td>
                      <td className="p-2 text-center">
                        {getPerformance(res.score)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* SUMMARY */}
            <div className="px-4 pb-4 text-sm border-t">
              <p className="mt-2">
                <strong>Total Subjects:</strong> {selectedStudent.results.length}
              </p>
              <p>
                <strong>Average Score:</strong>{" "}
                {(
                  selectedStudent.results.reduce((a, b) => a + b.score, 0) /
                  selectedStudent.results.length
                ).toFixed(2)}
              </p>
              <p>Teacher:Hillary(Code-Ever)</p>
            </div>

            {/* ACTIONS */}
            <div className="flex justify-between p-4 border-t">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Close
              </button>

              <button
                onClick={() => sendToParent(selectedStudent.id)}
                disabled={selectedStudent.sent}
                className={`px-4 py-2 rounded flex items-center gap-2 ${
                  selectedStudent.sent
                    ? "bg-green-500 cursor-not-allowed"
                    : "bg-blue-600 text-white"
                }`}
              >
                <FaEnvelope />
                {selectedStudent.sent ? "Sent" : "Send to Parent"}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default SenToParents;