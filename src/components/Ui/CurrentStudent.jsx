import React from "react";
import { Link } from "react-router-dom";

const CurrentStudent = () => {
  const NewRegisterdStudent = [
    { name: "Hillary Ikechukwu", class: "Primary 2", age: "10" },
    { name: "John Doe", class: "Primary 3", age: "11" },
    { name: "Mary Jane", class: "Primary 1", age: "9" },
    { name: "Samuel Obi", class: "Primary 4", age: "12" },
    { name: "Grace Ada", class: "Primary 5", age: "13" },
    { name: "Peter Okafor", class: "Primary 6", age: "14" },
    { name: "Chinedu Eze", class: "Primary 2", age: "10" },
    { name: "Blessing Ugo", class: "Primary 3", age: "11" },
  ];

  // Show only first 7 students
  const displayedStudents = NewRegisterdStudent.slice(0, 7);

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mt-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          New Registered Students
        </h2>

        {/* View All */}
        <Link
          to="/students"
          className="text-sm text-green-600 hover:underline"
        >
          View All
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-500 border-b">
              <th className="py-3">Name</th>
              <th className="py-3">Class</th>
              <th className="py-3">Age</th>
            </tr>
          </thead>

          <tbody>
            {displayedStudents.map((student, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="py-3">{student.name}</td>
                <td className="py-3">{student.class}</td>
                <td className="py-3">{student.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Optional: show count */}
      <div className="text-xs text-gray-400 mt-3">
        Showing {displayedStudents.length} of {NewRegisterdStudent.length}
      </div>
    </div>
  );
};

export default CurrentStudent;