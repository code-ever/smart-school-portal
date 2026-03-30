import React, { useEffect, useState } from "react";
import { FaEdit, FaEye } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
const ManageStudent = () => {
    const [students, setStudents] = useState( [
        {
            id: 1,
            fullName: "John Okafor",
            gender: "Male",
            dob: "2015-04-10",
            state: "Enugu",
            studentClass: "Primary 3",
            parentName: "Mr. Okafor",
            parentPhone: "08012345678",
            status: "Active",
            photo: null,
        },
    ] );

    const [selectedStudent, setSelectedStudent] = useState( null );
    const [isEditing, setIsEditing] = useState( false );

    const handleEdit = ( student ) => {
        setSelectedStudent( student );
        setIsEditing( true );
    };

    const handleView = ( student ) => {
        setSelectedStudent( student );
        setIsEditing( false );
    };

    const handleChange = ( e ) => {
        const { name, value } = e.target;
        setSelectedStudent( ( prev ) => ( {
            ...prev,
            [name]: value,
        } ) );
    };

    const toggleStatus = ( id ) => {
        setStudents( ( prev ) =>
            prev.map( ( s ) =>
                s.id === id
                    ? {
                        ...s,
                        status: s.status === "Active" ? "Blocked" : "Active",
                    }
                    : s
            )
        );
    };

    //date
    const [dayInfo, setDayInfo] = useState();

    useEffect( () => {
        const now = new Date();
        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        };
        setDayInfo( now.toLocaleDateString( "en-US", options ) );
    }, [] );
    return (
        <div>
            {/* HEADER */}
            <div className='bg-white py-4 p-4 flex justify-between items-center'>
                <div className='text-gray-600'>
                    <div className="flex items-center gap-x-2">
                        <Link to="/"><FaHome className="text-yellow-600" /></Link>/
                        <p>Admin Dashboard</p>
                    </div>
                    <p className='text-sm'>{dayInfo}</p>
                </div>

                
            </div>

            <div className="p-6">
                <h2 className="text-2xl font-bold mb-6">Manage Students</h2>

                {/* TABLE */}
                <div className="overflow-x-auto bg-white shadow rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left">Full Name</th>
                                <th className="p-3 text-left">Class</th>
                                <th className="p-3 text-left">Gender</th>
                                <th className="p-3 text-left">State</th>
                                <th className="p-3 text-left">Status</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.map( ( student ) => (
                                <tr key={student.id} className="border-t">
                                    <td className="p-3">{student.fullName}</td>
                                    <td className="p-3">{student.studentClass}</td>
                                    <td className="p-3">{student.gender}</td>
                                    <td className="p-3">{student.state}</td>

                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded text-xs ${student.status === "Active"
                                                ? "bg-green-100 text-green-600"
                                                : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {student.status}
                                        </span>
                                    </td>

                                    <td className="p-3 flex gap-3 justify-center">
                                        <button
                                            onClick={() => handleView( student )}
                                            className="text-blue-500"
                                        >
                                            <FaEye size={18} />
                                        </button>

                                        <button
                                            onClick={() => handleEdit( student )}
                                            className="text-green-500"
                                        >
                                            <FaEdit size={18} />
                                        </button>

                                        <button
                                            onClick={() => toggleStatus( student.id )}
                                            className="text-red-500 text-xs"
                                        >
                                            {student.status === "Active" ? "Block" : "Unblock"}
                                        </button>
                                    </td>
                                </tr>
                            ) )}
                        </tbody>
                    </table>
                </div>

                {/* MODAL */}
                {selectedStudent && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white w-full max-w-2xl p-6 rounded-xl relative">

                            {/* CLOSE BUTTON */}
                            <button
                                onClick={() => setSelectedStudent( null )}
                                className="absolute top-3 right-3"
                            >
                                <IoClose size={22} />
                            </button>

                            {/* PROFILE HEADER */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                                    {selectedStudent.photo ? (
                                        <img
                                            src={selectedStudent.photo}
                                            alt="student"
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-xs">No Image</span>
                                    )}
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        {selectedStudent.fullName}
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        {selectedStudent.studentClass}
                                    </p>
                                </div>
                            </div>

                            {/* VIEW MODE */}
                            {!isEditing ? (
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <p>
                                        <strong>Gender:</strong> {selectedStudent.gender}
                                    </p>
                                    <p>
                                        <strong>Date of Birth:</strong> {selectedStudent.dob}
                                    </p>
                                    <p>
                                        <strong>State:</strong> {selectedStudent.state}
                                    </p>
                                    <p>
                                        <strong>Parent Name:</strong> {selectedStudent.parentName}
                                    </p>
                                    <p>
                                        <strong>Parent Phone:</strong>{" "}
                                        {selectedStudent.parentPhone}
                                    </p>
                                    <p>
                                        <strong>Status:</strong> {selectedStudent.status}
                                    </p>
                                </div>
                            ) : (
                                /* EDIT MODE */
                                <div className="grid grid-cols-2 gap-3">
                                    <input
                                        name="fullName"
                                        value={selectedStudent.fullName}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Full Name"
                                    />

                                    <select
                                        name="gender"
                                        value={selectedStudent.gender}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>

                                    <input
                                        type="date"
                                        name="dob"
                                        value={selectedStudent.dob}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    />

                                    <input
                                        name="state"
                                        value={selectedStudent.state}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="State"
                                    />

                                    <input
                                        name="studentClass"
                                        value={selectedStudent.studentClass}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Class"
                                    />

                                    <input
                                        name="parentName"
                                        value={selectedStudent.parentName}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Parent Name"
                                    />

                                    <input
                                        name="parentPhone"
                                        value={selectedStudent.parentPhone}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Parent Phone"
                                    />
                                </div>
                            )}

                            {/* ACTION BUTTONS */}
                            <div className="flex justify-end gap-3 mt-6">
                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing( true )}
                                        className="bg-green-500 text-white px-4 py-2 rounded"
                                    >
                                        Edit
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsEditing( false )}
                                        className="bg-blue-500 text-white px-4 py-2 rounded"
                                    >
                                        Save
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageStudent;