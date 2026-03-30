import React, { useEffect, useState } from "react";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

const UploadResult = () => {
    const [term, setTerm] = useState("");
    const [className, setClassName] = useState("");
    const [studentId, setStudentId] = useState("");
    const [subjects, setSubjects] = useState([]);

    const [results, setResults] = useState([
        { subject: "", score: "" },
    ]);

    // Load subjects (replace with API later)
    const loadSubjects = (term, className) => {
        const data = {
            first_primary1: ["Math", "English", "Basic Science"],
            second_primary1: ["Math", "English", "Civic Education"],
            jss1: ["Math", "English", "Basic Tech", "Social Studies"],
            ss1: ["Math", "English", "Physics", "Chemistry"],
        };

        const key = `${term}_${className}`;
        return data[key] || [];
    };

    useEffect(() => {
        if (term && className) {
            const loaded = loadSubjects(term, className);
            setSubjects(loaded);

            // Reset results when subjects reload
            setResults([{ subject: "", score: "" }]);
        }
    }, [term, className]);

    const handleChange = (index, field, value) => {
        const updated = [...results];
        updated[index][field] = value;
        setResults(updated);
    };

    const addResultRow = () => {
        // Prevent adding if all current rows are incomplete
        const lastRow = results[results.length - 1];
        if (!lastRow.subject || !lastRow.score) {
            alert("Please complete the current row before adding another.");
            return;
        }

        setResults([...results, { subject: "", score: "" }]);
    };

    const handleSubmit = () => {
        const payload = {
            term,
            className,
            studentId,
            results,
        };

        console.log("Submitted Data:", payload);

        // Reset after submit
        setStudentId("");
        setResults([{ subject: "", score: "" }]);
    };

    return (
        <div>
            <div className='text-gray-600 m-6 flex items-center gap-x-2 mt-8'>
                <Link to="/"><FaHome className="text-yellow-600" /></Link>/
                <p>Upload Result</p>
            </div>

            <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg">

                <h2 className="text-2xl font-bold mb-2">Upload Student Results</h2>
                <p className="text-gray-600 mb-6">
                    Select term, class, enter student ID once, then add subjects and scores.
                </p>

                {/* Term & Class */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <select
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Term</option>
                        <option value="first">First Term</option>
                        <option value="second">Second Term</option>
                        <option value="third">Third Term</option>
                    </select>

                    <select
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Class</option>
                        <option value="primary1">Primary 1</option>
                        <option value="jss1">JSS 1</option>
                        <option value="ss1">SS 1</option>
                    </select>
                </div>

                {/* Student ID */}
                <div className="mb-6">
                    <input
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        className="w-full border p-2 rounded"
                        placeholder="Enter Student ID"
                    />
                </div>

                {/* Results */}
                <div className="space-y-4">
                    {results.map((item, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-4 rounded"
                        >
                            {/* Subject Dropdown */}
                            <select
                                value={item.subject}
                                onChange={(e) =>
                                    handleChange(index, "subject", e.target.value)
                                }
                                className="border p-2 rounded"
                            >
                                <option value="">Select Subject</option>
                                {subjects.map((subj, i) => (
                                    <option key={i} value={subj}>
                                        {subj}
                                    </option>
                                ))}
                            </select>

                            {/* Score */}
                            <input
                                type="number"
                                placeholder="Score"
                                value={item.score}
                                onChange={(e) =>
                                    handleChange(index, "score", e.target.value)
                                }
                                className="border p-2 rounded"
                            />
                        </div>
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                    <button
                        onClick={addResultRow}
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                        disabled={!studentId || !term || !className}
                    >
                        Add Subject
                    </button>

                    <button
                        onClick={handleSubmit}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                        disabled={!studentId || !term || !className}
                    >
                        Save Results
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UploadResult;