import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { FaPrint, FaDownload } from "react-icons/fa";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AttendanceDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [records] = useState([
    { id: 1, date: "2026-03-20", status: "Present", class: "Primary 2" },
    { id: 2, date: "2026-03-21", status: "Absent", class: "Primary 2" },
    { id: 3, date: "2026-03-22", status: "Present", class: "Primary 3" },
  ]);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date");

  // 🔍 FILTER + SORT
  const filteredRecords = useMemo(() => {
    let data = [...records];

    if (search) {
      data = data.filter((r) =>
        r.class.toLowerCase().includes(search.toLowerCase())
      );
    }

    data.sort((a, b) => {
      if (sort === "date") return new Date(b.date) - new Date(a.date);
      if (sort === "status") return a.status.localeCompare(b.status);
      return 0;
    });

    return data;
  }, [records, search, sort]);

  // 🖨️ PRINT FUNCTION
  const handlePrint = () => {
    window.print();
  };

  // 📥 DOWNLOAD PDF
  const handleDownload = () => {
    const doc = new jsPDF();

    doc.text(`${state?.name} Attendance Report`, 14, 15);

    autoTable(doc, {
      startY: 20,
      head: [["Date", "Class", "Status"]],
      body: filteredRecords.map((rec) => [
        rec.date,
        rec.class,
        rec.status,
      ]),
    });

    doc.save(`${state?.name}-attendance.pdf`);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-xl">
            <IoArrowBack />
          </button>
          <h2 className="text-2xl font-bold">
            {state?.name} Attendance
          </h2>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded"
          >
            <FaPrint /> Print
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded"
          >
            <FaDownload /> Download
          </button>
        </div>
      </div>

      {/* PROFILE */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
        <img
          src={state?.image}
          alt="student"
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold">{state?.name}</p>
          <p className="text-sm text-gray-500">{state?.class}</p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by class..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="date">Sort by Date</option>
          <option value="status">Sort by Status</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-200 text-left">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Class</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredRecords.map((rec) => (
              <tr key={rec.id} className="border-t">
                <td className="p-3">{rec.date}</td>
                <td className="p-3">{rec.class}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      rec.status === "Present"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {rec.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className="mt-10 bg-white p-4 rounded-xl shadow text-sm text-gray-600">
        <p>
          This page shows the detailed attendance history of a student.
          You can track daily presence, analyze attendance trends, and
          export records using the print or download options for reporting.
        </p>
      </div>
    </div>
  );
};

export default AttendanceDetails;