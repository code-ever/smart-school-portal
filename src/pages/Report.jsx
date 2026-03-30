import React, { useEffect, useState } from "react";
import { FaReply, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaHome, FaPlus } from "react-icons/fa";
const Report = () => {
    const [selectedReport, setSelectedReport] = useState( null );
    const [responseModal, setResponseModal] = useState( null );
    const [search, setSearch] = useState( "" );
    const [sortBy, setSortBy] = useState( "date" );
    const [currentPage, setCurrentPage] = useState( 1 );
    const reportsPerPage = 10;

    const reports = [
        {
            id: 1,
            title: "Bullying in Class",
            sender: "Parent",
            name: "Mrs. Okafor",
            student: "John Doe",
            class: "Primary 3",
            priority: "High",
            status: "Pending",
            date: "2026-03-20",
            message: "My child has been bullied during break time.",
        },
        {
            id: 2,
            title: "Late Coming Issue",
            sender: "Teacher",
            name: "Mr. James",
            student: "Mary Ada",
            class: "Primary 2",
            priority: "Medium",
            status: "In Progress",
            date: "2026-03-18",
            message: "Student comes late often.",
        },
        {
            id: 3,
            title: "Missing Books",
            sender: "Student",
            name: "David Obi",
            student: "David Obi",
            class: "Primary 4",
            priority: "Low",
            status: "Resolved",
            date: "2026-03-15",
            message: "My books are missing.",
        },
    ];

    // FILTER
    const filteredReports = reports
        .filter( ( r ) =>
            r.title.toLowerCase().includes( search.toLowerCase() )
        )
        .sort( ( a, b ) => {
            if ( sortBy === "date" ) return new Date( b.date ) - new Date( a.date );
            if ( sortBy === "priority" ) {
                const order = { High: 3, Medium: 2, Low: 1 };
                return order[b.priority] - order[a.priority];
            }
            return 0;
        } );

    // PAGINATION
    const indexOfLast = currentPage * reportsPerPage;
    const indexOfFirst = indexOfLast - reportsPerPage;
    const currentReports = filteredReports.slice( indexOfFirst, indexOfLast );
    const totalPages = Math.ceil( filteredReports.length / reportsPerPage );

    const getStatusColor = ( status ) => {
        if ( status === "Pending" ) return "bg-red-100 text-red-600";
        if ( status === "In Progress" ) return "bg-yellow-100 text-yellow-600";
        return "bg-green-100 text-green-600";
    };

    const getPriorityColor = ( priority ) => {
        if ( priority === "High" ) return "bg-red-500";
        if ( priority === "Medium" ) return "bg-yellow-500";
        return "bg-green-500";
    };

    //date
    const [dayInfo, setDayInfo] = useState();

    // simulate admin (later replace with backend auth)
    const is_admin = true;

    useEffect( () => {
        const now = new Date()
        const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
        const formatted = now.toLocaleDateString( "en-US", options );
        setDayInfo( formatted );
    }, [] );

    return (
        <div>
            <div className='bg-white py-4 p-4'>
                <div className='flex justify-between items-center'>
                    <div className='text-gray-600'>
                        <p>Dashboard</p>
                        <p className='text-sm'>{dayInfo}</p>
                    </div>
                    {/* <div className='flex items-center gap-x-2 bg-amber-500 p-2 rounded-md'>
                        <FaPlus />
                        <Link to="/register-student">Register New Student</Link>
                      </div> */}
                </div>
            </div>

            {/* Breadcrumb */}
            <div className='py-4 p-4 font-serif'>
                <div className="flex gap-x-3 items-center text-gray-600">
                    <Link to='/'><FaHome className="text-amber-500" /></Link> /
                    <div className="">
                        <h1 className="text-sm font-bold">Reports & Complaints</h1>
                    </div>
                </div>
            </div>
            <div className="min-h-screen bg-gray-100 p-4 md:p-8">

                {/* HEADER */}


                {/* SEARCH + SORT */}
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3 mb-4">

                    <div className="flex items-center bg-white px-3 rounded shadow w-full">
                        <FaSearch className="text-gray-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search reports..."
                            className="w-full p-2 outline-none"
                            value={search}
                            onChange={( e ) => setSearch( e.target.value )}
                        />
                    </div>

                    <select
                        className="bg-white p-2 rounded shadow"
                        value={sortBy}
                        onChange={( e ) => setSortBy( e.target.value )}
                    >
                        <option value="date">Sort by Date</option>
                        <option value="priority">Sort by Priority</option>
                    </select>
                </div>

                {/* TABLE */}
                <div className="max-w-6xl mx-auto bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-200 text-left">
                            <tr>
                                <th className="p-3">Title</th>
                                <th className="p-3">Sender</th>
                                <th className="p-3">Student</th>
                                <th className="p-3">Class</th>
                                <th className="p-3">Priority</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Date</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentReports.map( ( report ) => (
                                <tr key={report.id} className="border-t hover:bg-gray-50">
                                    <td className="p-3 font-medium">{report.title}</td>
                                    <td className="p-3">{report.sender}</td>
                                    <td className="p-3">{report.student}</td>
                                    <td className="p-3">{report.class}</td>

                                    <td className="p-3">
                                        <span className={`text-white px-2 py-1 rounded text-xs ${getPriorityColor( report.priority )}`}>
                                            {report.priority}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor( report.status )}`}>
                                            {report.status}
                                        </span>
                                    </td>

                                    <td className="p-3">{report.date}</td>

                                    <td className="p-3 flex gap-3">
                                        <button
                                            onClick={() => setSelectedReport( report )}
                                            className="text-blue-600 hover:underline"
                                        >
                                            View
                                        </button>

                                        <button
                                            onClick={() => setResponseModal( report )}
                                            className="text-green-600"
                                        >
                                            <FaReply />
                                        </button>
                                    </td>
                                </tr>
                            ) )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                <div className="max-w-6xl mx-auto flex justify-center mt-4 gap-2">
                    {[...Array( totalPages )].map( ( _, i ) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage( i + 1 )}
                            className={`px-3 py-1 rounded ${currentPage === i + 1 ? "bg-blue-600 text-white" : "bg-gray-300"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ) )}
                </div>

                {/* VIEW MODAL */}
                {selectedReport && (
                    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
                        <div className="bg-white p-6 rounded-lg max-w-md w-full">
                            <h2 className="font-bold mb-2">{selectedReport.title}</h2>
                            <p className="text-sm text-gray-500 mb-2">
                                {selectedReport.name} ({selectedReport.sender})
                            </p>
                            <p className="text-sm">{selectedReport.message}</p>

                            <button
                                onClick={() => setSelectedReport( null )}
                                className="mt-4 bg-gray-300 px-4 py-2 rounded"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}

                {/* RESPONSE MODAL */}
                {responseModal && (
                    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
                        <div className="bg-white p-6 rounded-lg max-w-md w-full">
                            <h2 className="font-bold mb-4">Respond to Report</h2>

                            <textarea
                                placeholder="Write your response..."
                                className="w-full border p-2 rounded mb-4"
                                rows={4}
                            />

                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() => setResponseModal( null )}
                                    className="bg-gray-300 px-4 py-2 rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={() => {
                                        alert( "Response sent!" );
                                        setResponseModal( null );
                                    }}
                                    className="bg-blue-600 text-white px-4 py-2 rounded"
                                >
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Report;