import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ShowExam = () => {
  const navigate = useNavigate();

  // MOCK STUDENT DATA
  const student = {
    name: "John Doe",
    examNo: "EXAM123",
    className: "JSS1",
    image: "https://via.placeholder.com/60",
  };

  // MOCK QUESTIONS
  const questions = [
    {
      id: 1,
      question: "What is 2 + 2?",
      options: ["2", "3", "4", "5"],
    },
    {
      id: 2,
      question: "What is 5 x 3?",
      options: ["15", "10", "20", "25"],
    },
    {
      id: 3,
      question: "Capital of France?",
      options: ["London", "Paris", "Berlin", "Madrid"],
    },
    {
      id: 4,
      question: "Which is a mammal?",
      options: ["Shark", "Eagle", "Whale", "Snake"],
    },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes

  // TIMER
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          alert("Time is up! Exam will be submitted.");
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // PAGINATION (2 QUESTIONS PER PAGE)
  const questionsPerPage = 2;
  const startIndex = currentPage * questionsPerPage;
  const currentQuestions = questions.slice(
    startIndex,
    startIndex + questionsPerPage
  );

  const handleOptionChange = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option,
    });
  };

  const nextPage = () => {
    if ((currentPage + 1) * questionsPerPage < questions.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const submitExam = () => {
    console.log("Submitted Answers:", answers);
    alert("Exam submitted successfully!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="bg-white shadow rounded-lg p-4 flex justify-between items-center mb-6">

        {/* STUDENT INFO */}
        <div className="flex items-center gap-3">
          <img
            src={student.image}
            alt="student"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">{student.name}</p>
            <p className="text-sm text-gray-500">
              Exam No: {student.examNo}
            </p>
            <p className="text-sm text-gray-500">
              Class: {student.className}
            </p>
          </div>
        </div>

        {/* TIMER */}
        <div className="text-red-600 font-bold text-lg">
          Time Left: {formatTime(timeLeft)}
        </div>

      </div>

      {/* QUESTIONS */}
      <div className="bg-white shadow rounded-lg p-6 space-y-6">

        {currentQuestions.map((q) => (
          <div key={q.id} className="border-b pb-4">
            <p className="font-medium mb-2">
              {q.id}. {q.question}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {q.options.map((opt, index) => (
                <label
                  key={index}
                  className="flex items-center gap-2 border p-2 rounded cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    checked={answers[q.id] === opt}
                    onChange={() => handleOptionChange(q.id, opt)}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* NAVIGATION */}
        <div className="flex justify-between mt-4">

          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="px-4 py-2 bg-gray-400 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>

          {startIndex + questionsPerPage >= questions.length ? (
            <button
              onClick={submitExam}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Submit Exam
            </button>
          ) : (
            <button
              onClick={nextPage}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Next
            </button>
          )}

        </div>

      </div>
    </div>
  );
};

export default ShowExam;