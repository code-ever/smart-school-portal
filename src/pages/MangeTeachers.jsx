import React, { useState, useMemo, useEffect } from "react";
import { AiOutlineEye, AiOutlineEdit } from "react-icons/ai";
import { FaUserLock, FaUserCheck, FaPlus } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const MangeTeachers = () => {
    const [teachers, setTeachers] = useState( [
        {
            id: 1,
            fullName: "Mr. John Okafor",
            maritalStatus: "Married",
            state: "Enugu",
            age: 35,
            classes: ["Primary 3", "Primary 4"],
            subject: "Mathematics",
            qualification: "BSc Education",
            startDate: "2020-09-10",
            status: "Active",
            passport: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
            id: 2,
            fullName: "Mrs. Ada Nwosu",
            maritalStatus: "Single",
            state: "Anambra",
            age: 29,
            classes: ["Primary 1"],
            subject: "English",
            qualification: "BEd English",
            startDate: "2022-01-15",
            status: "Blocked",
            passport: "https://randomuser.me/api/portraits/women/44.jpg",
        },
    ] );

    const [selectedTeacher, setSelectedTeacher] = useState( null );
    const [isEditing, setIsEditing] = useState( false );

    // ✅ ADD MODAL STATE
    const [showAddModal, setShowAddModal] = useState( false );

    const [newTeacher, setNewTeacher] = useState( {
        fullName: "",
        maritalStatus: "",
        state: "",
        age: "",
        subjects: "",
        qualification: "",
        startDate: "",
        classes: "",
    } );

    const handleNewChange = ( e ) => {
        const { name, value } = e.target;
        setNewTeacher( ( prev ) => ( {
            ...prev,
            [name]: value,
        } ) );
    };

    const handleAddTeacher = () => {
        const payload = {
            id: teachers.length + 1,
            fullName: newTeacher.fullName,
            maritalStatus: newTeacher.maritalStatus,
            state: newTeacher.state,
            age: newTeacher.age,
            qualification: newTeacher.qualification,
            startDate: newTeacher.startDate,
            status: "Active",
            passport: "https://randomuser.me/api/portraits/men/1.jpg",
            subject: newTeacher.subjects
                .split( "," )
                .map( ( s ) => s.trim() ),
            classes: newTeacher.classes
                .split( "," )
                .map( ( c ) => c.trim() ),
        };

        setTeachers( ( prev ) => [...prev, payload] );
        setShowAddModal( false );
    };

    const [search, setSearch] = useState( "" );
    const [sortKey, setSortKey] = useState( "fullName" );
    const [currentPage, setCurrentPage] = useState( 1 );
    const itemsPerPage = 5;

    const handleBlockToggle = ( id ) => {
        setTeachers( ( prev ) =>
            prev.map( ( t ) =>
                t.id === id
                    ? {
                        ...t,
                        status: t.status === "Active" ? "Blocked" : "Active",
                    }
                    : t
            )
        );
    };

    const handleChange = ( e ) => {
        const { name, value } = e.target;
        setSelectedTeacher( ( prev ) => ( {
            ...prev,
            [name]: value,
        } ) );
    };

    const handleSave = () => {
        setTeachers( ( prev ) =>
            prev.map( ( t ) =>
                t.id === selectedTeacher.id ? selectedTeacher : t
            )
        );
        setIsEditing( false );
    };

    const filteredTeachers = useMemo( () => {
        let data = [...teachers];

        if ( search ) {
            data = data.filter( ( t ) =>
                t.fullName.toLowerCase().includes( search.toLowerCase() )
            );
        }

        data.sort( ( a, b ) => {
            if ( sortKey === "fullName" ) return a.fullName.localeCompare( b.fullName );
            if ( sortKey === "state" ) return a.state.localeCompare( b.state );
            if ( sortKey === "status" ) return a.status.localeCompare( b.status );
            return 0;
        } );

        return data;
    }, [teachers, search, sortKey] );

    const totalPages = Math.ceil( filteredTeachers.length / itemsPerPage );

    const paginatedTeachers = filteredTeachers.slice(
        ( currentPage - 1 ) * itemsPerPage,
        currentPage * itemsPerPage
    );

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

                {/* ✅ ADD BUTTON RIGHT SIDE */}
                <div
                    onClick={() => setShowAddModal( true )}
                    className="flex items-center gap-2 bg-amber-500 p-2 rounded-md cursor-pointer"
                >
                    <FaPlus />
                    <p>Add New Teacher</p>
                </div>
            </div>

            <div className="min-h-screen bg-gray-100 p-6">

                {/* HEADER */}
                <div className="max-w-6xl mx-auto mb-6">
                    <h1 className="text-2xl font-bold">Manage Teachers</h1>
                    <p className="text-gray-500 text-sm">
                        View, search, sort and manage teacher records
                    </p>
                </div>

                {/* SEARCH + SORT */}
                <div className="max-w-6xl mx-auto flex gap-3 mb-4">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={search}
                        onChange={( e ) => setSearch( e.target.value )}
                        className="border p-2 rounded w-full"
                    />

                    <select
                        value={sortKey}
                        onChange={( e ) => setSortKey( e.target.value )}
                        className="border p-2 rounded"
                    >
                        <option value="fullName">Sort by Name</option>
                        <option value="state">Sort by State</option>
                        <option value="status">Sort by Status</option>
                    </select>
                </div>

                {/* TABLE */}
                <div className="max-w-6xl mx-auto bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-200 text-left">
                            <tr>
                                <th className="p-3">Full Name</th>
                                <th className="p-3">Marital Status</th>
                                <th className="p-3">State</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {paginatedTeachers.map( ( teacher ) => (
                                <tr key={teacher.id} className="border-t hover:bg-gray-50">
                                    <td className="p-3">{teacher.fullName}</td>
                                    <td className="p-3">{teacher.maritalStatus}</td>
                                    <td className="p-3">{teacher.state}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs ${teacher.status === "Active"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-red-100 text-red-600"
                                            }`}>
                                            {teacher.status}
                                        </span>
                                    </td>

                                    <td className="p-3 flex gap-3 text-lg">
                                        <button onClick={() => { setSelectedTeacher( teacher ); setIsEditing( false ); }}>
                                            <AiOutlineEye />
                                        </button>

                                        <button onClick={() => { setSelectedTeacher( teacher ); setIsEditing( true ); }}>
                                            <AiOutlineEdit />
                                        </button>

                                        <button onClick={() => handleBlockToggle( teacher.id )}>
                                            {teacher.status === "Active" ? <FaUserLock /> : <FaUserCheck />}
                                        </button>
                                    </td>
                                </tr>
                            ) )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                <div className="max-w-6xl mx-auto flex justify-between mt-4">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage( p => p - 1 )}>Prev</button>
                    <p>Page {currentPage} of {totalPages}</p>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage( p => p + 1 )}>Next</button>
                </div>

                {/* VIEW / EDIT MODAL */}
                {selectedTeacher && (
                    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
                        <div className="bg-white p-6 rounded-xl w-full max-w-3xl relative">

                            <button onClick={() => setSelectedTeacher( null )} className="absolute top-3 right-3">
                                <IoMdClose />
                            </button>

                            <div className="flex gap-4 mb-4">
                                <img src={selectedTeacher.passport} className="w-20 h-20 rounded-full" />
                                <div>
                                    <h2 className="text-xl font-bold">{selectedTeacher.fullName}</h2>
                                </div>
                            </div>

                            {!isEditing ? (
                                <div className="grid grid-cols-2 gap-3 text-sm">

                                    <p><strong>Full Name:</strong> {selectedTeacher.fullName}</p>

                                    <p><strong>State:</strong> {selectedTeacher.state}</p>

                                    <p><strong>Marital Status:</strong> {selectedTeacher.maritalStatus}</p>

                                    <p><strong>Age:</strong> {selectedTeacher.age}</p>

                                    <p><strong>Qualification:</strong> {selectedTeacher.qualification}</p>

                                    <p><strong>Subject:</strong> {selectedTeacher.subject}</p>

                                    <p><strong>Classes:</strong> {selectedTeacher.classes?.join( ", " )}</p>

                                    <p><strong>Start Date:</strong> {selectedTeacher.startDate}</p>

                                    <p><strong>Status:</strong> {selectedTeacher.status}</p>

                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-3">

                                    <input
                                        name="fullName"
                                        value={selectedTeacher.fullName}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Full Name"
                                    />

                                    <input
                                        name="state"
                                        value={selectedTeacher.state}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="State"
                                    />

                                    <input
                                        name="maritalStatus"
                                        value={selectedTeacher.maritalStatus}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Marital Status"
                                    />

                                    <input
                                        name="age"
                                        type="number"
                                        value={selectedTeacher.age}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Age"
                                    />

                                    <input
                                        name="qualification"
                                        value={selectedTeacher.qualification}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Qualification"
                                    />

                                    <input
                                        name="subject"
                                        value={selectedTeacher.subject}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                        placeholder="Subject"
                                    />

                                    <input
                                        name="classes"
                                        value={selectedTeacher.classes?.join( ", " )}
                                        onChange={( e ) =>
                                            setSelectedTeacher( ( prev ) => ( {
                                                ...prev,
                                                classes: e.target.value.split( "," ).map( ( c ) => c.trim() ),
                                            } ) )
                                        }
                                        className="border p-2 rounded"
                                        placeholder="Classes (comma separated)"
                                    />

                                    <input
                                        type="date"
                                        name="startDate"
                                        value={selectedTeacher.startDate}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    />

                                </div>
                            )}

                            <div className="flex justify-end mt-4 gap-3">
                                <button onClick={() => setSelectedTeacher( null )} className="bg-gray-300 px-4 py-2 rounded">Close</button>
                                {isEditing && <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>}
                            </div>
                        </div>
                    </div>
                )}

                {/* ✅ ADD TEACHER MODAL */}
                {showAddModal && (
                    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
                        <div className="bg-white w-full max-w-2xl rounded-xl p-6 relative">

                            <button onClick={() => setShowAddModal( false )} className="absolute top-3 right-3">
                                <IoMdClose />
                            </button>

                            <h2 className="text-xl font-bold mb-4">Add New Teacher</h2>

                            <div className="grid grid-cols-2 gap-3">

                                <input name="fullName" placeholder="Full Name" onChange={handleNewChange} className="border p-2 rounded" />

                                <select name="maritalStatus" onChange={handleNewChange} className="border p-2 rounded">
                                    <option value="">Marital Status</option>
                                    <option>Single</option>
                                    <option>Married</option>
                                    <option>Divorced</option>
                                </select>

                                <select name="state" onChange={handleNewChange} className="border p-2 rounded">
                                    <option value="">State</option>
                                    <option>Enugu</option>
                                    <option>Lagos</option>
                                    <option>Abuja</option>
                                    <option>Anambra</option>
                                </select>

                                <input name="age" type="number" placeholder="Age" onChange={handleNewChange} className="border p-2 rounded" />

                                <input name="subjects" placeholder="Subjects (comma separated)" onChange={handleNewChange} className="border p-2 rounded col-span-2" />

                                <input name="classes" placeholder="Classes (comma separated)" onChange={handleNewChange} className="border p-2 rounded col-span-2" />

                                <input name="qualification" placeholder="Qualification" onChange={handleNewChange} className="border p-2 rounded col-span-2" />

                                <input type="date" name="startDate" onChange={handleNewChange} className="border p-2 rounded col-span-2" />
                            </div>

                            <button onClick={handleAddTeacher} className="mt-5 bg-blue-600 text-white px-4 py-2 rounded w-full">
                                Save Teacher
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default MangeTeachers;