import React, { useState } from "react";
import { FaHome, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Exam = () => {
  const navigate = useNavigate();

  const [examId, setExamId] = useState("");
  const [examData, setExamData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const examDatabase = {
    EXAM123: {
      subject: "Mathematics",
      description:
        "Click to select the correct answer. Submit your answer after selecting the right option. Once you click 'Start Exam', your time will begin. Good luck!",
      duration: "60 minutes",
    },
    EXAM456: {
      subject: "English",
      description:
        "Read each question carefully and choose the best answer. Ensure you submit before time runs out. Timer starts immediately after clicking Start.",
      duration: "45 minutes",
    },
  };

  const handleSearch = () => {
    setLoading(true);
    setSearched(false);

    setTimeout(() => {
      const found = examDatabase[examId.toUpperCase()];
      setExamData(found || null);
      setSearched(true);
      setLoading(false);
    }, 1000);
  };

  const startExam = () => {
    if (!examData) return;
    navigate(`/show-exam`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

      {/* HEADER */}
      <div className="w-full max-w-3xl flex justify-between items-center mb-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-700 hover:text-black"
        >
          <FaHome /> Home
        </button>

        <h1 className="text-xl font-bold">Online Exam Portal</h1>
      </div>

      {/* WRITE-UP */}
      <div className="w-full max-w-3xl bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-2">Instructions</h2>

        <p className="text-sm text-gray-700 leading-relaxed">
          Click to select the correct answer. Submit your answer after selecting
          the right option or choice. Once you click <strong>Start Exam</strong>,
          your time will begin counting immediately. Do not refresh the page
          during the exam. Ensure you complete and submit before the timer
          expires. Good luck!
        </p>
      </div>

      {/* LOGIN CARD */}
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6">

        {/* INPUT */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Enter Exam ID
          </label>

          <input
            type="text"
            value={examId}
            onChange={(e) => setExamId(e.target.value)}
            placeholder="e.g. EXAM123"
            className="w-full border p-3 rounded"
          />
        </div>

        <button
          onClick={handleSearch}
          className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-400"
        >
          {loading ? "Searching..." : "Login / Find Exam"}
        </button>

        {/* RESULT */}
        <div className="mt-6">

          {/* NO EXAM FOUND */}
          {searched && !examData && (
            <div className="text-center text-gray-500 py-10">
              <FaSearch size={40} className="mx-auto mb-3" />
              <p className="font-semibold">No exam found</p>
              <p className="text-sm">
                Please check your Exam ID or contact your administrator.
              </p>
            </div>
          )}

          {/* EXAM FOUND */}
          {examData && (
            <div className="border rounded-lg p-5 space-y-4">

              <h2 className="text-lg font-bold">
                Subject: {examData.subject}
              </h2>

              <p className="text-sm text-gray-700">
                {examData.description}
              </p>

              <div className="text-sm text-gray-600">
                <p><strong>Duration:</strong> {examData.duration}</p>
                <p>
                  <strong>Note:</strong> Timer will start immediately after clicking
                  Start Exam. Do not close or refresh the browser.
                </p>
              </div>

              <button
                onClick={startExam}
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Start Exam
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Exam;