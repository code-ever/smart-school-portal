import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const Assignments = () => {
  // date
  const [dayInfo, setDayInfo] = useState("");

  useEffect(() => {
    const now = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setDayInfo(now.toLocaleDateString("en-US", options));
  }, []);

  // 🔥 SAMPLE DATA (you can replace with API later)
  const assignments = [
    { id: 1, title: "English Assignment", due: "25 March 2026" },
    { id: 2, title: "Mathematics Assignment", due: "28 March 2026" },
    { id: 3, title: "Physics Assignment", due: "30 March 2026" },
    { id: 4, title: "Chemistry Assignment", due: "2 April 2026" },
    { id: 5, title: "Biology Assignment", due: "5 April 2026" },
    { id: 6, title: "Geography Assignment", due: "7 April 2026" },
  ];

  // 🔥 PAGINATION LOGIC
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 3;

  const totalPages = Math.ceil(assignments.length / perPage);

  const startIndex = (currentPage - 1) * perPage;
  const currentAssignments = assignments.slice(
    startIndex,
    startIndex + perPage
  );

  return (
    <div>
      {/* HEADER */}
      <div className="bg-white py-4 p-4 flex justify-between items-center shadow-sm">
        <div className="text-gray-600">
          <div className="flex items-center gap-x-2">
            <Link to="/">
              <FaHome className="text-yellow-600" />
            </Link>
            /<p>Assignment</p>
          </div>
          <p className="text-sm">{dayInfo}</p>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">All Assignments</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* ACTIVE */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-green-700">
              Active Assignments
            </h3>

            <div className="space-y-3 flex flex-col gap-y-2">
              {currentAssignments.map((item) => (
                <Link key={item.id} to="assignmentPage?ass">
                  <div className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl shadow cursor-pointer transition">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm">Due: {item.due}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* 🔥 PAGINATION */}
            <div className="flex items-center justify-between mt-6">
              
              {/* Prev */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
              >
                Prev
              </button>

              {/* Page Numbers */}
              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-lg text-sm transition ${
                        currentPage === page
                          ? "bg-green-600 text-white shadow-md scale-105"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              {/* Next */}
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
              >
                Next
              </button>
            </div>
          </div>

          {/* PASSED */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-600">
              Passed Assignments
            </h3>

            <div className="space-y-3">
              <div className="bg-gray-300 text-gray-600 p-4 rounded-xl shadow cursor-not-allowed opacity-70">
                <p className="font-semibold">English Assignment</p>
                <p className="text-sm">Expired</p>
              </div>

              <div className="bg-gray-300 text-gray-600 p-4 rounded-xl shadow cursor-not-allowed opacity-70">
                <p className="font-semibold">Mathematics Assignment</p>
                <p className="text-sm">Expired</p>
              </div>
            </div>
          </div>
        </div>

        {/* NOTE */}
        <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <p className="text-sm text-gray-700">
            📌 <strong>Note:</strong> Active assignments are available for
            submission. Passed assignments are no longer accessible.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Assignments;