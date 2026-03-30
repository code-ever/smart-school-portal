import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
const initialActivities = [
    { id: 1, title: "Resumption", date: "10 Jan 2026", type: "normal" },
    { id: 2, title: "Mid-Term Test", date: "15 Feb 2026", type: "test" },
    { id: 3, title: "PTA Meeting", date: "28 Feb 2026", type: "pta" },
    { id: 4, title: "Cultural Day", date: "10 March 2026", type: "event" },
    { id: 5, title: "Examination Begins", date: "25 March 2026", type: "exam" },
    { id: 6, title: "Closing Day", date: "10 April 2026", type: "closing" },
];

const getStyle = ( type ) => {
    switch ( type ) {
        case "exam":
            return "bg-red-100 text-red-700";
        case "event":
            return "bg-yellow-100 text-yellow-700";
        case "test":
            return "bg-blue-100 text-blue-700";
        case "pta":
            return "bg-purple-100 text-purple-700";
        case "closing":
            return "bg-gray-200 text-gray-700";
        default:
            return "bg-green-100 text-green-700";
    }
};

const TimeTable = () => {
    const [activities, setActivities] = useState( initialActivities );
    const [openModal, setOpenModal] = useState( false );
    const [editingId, setEditingId] = useState( null );

    const [form, setForm] = useState( {
        title: "",
        date: "",
        type: "normal",
    } );

    const openAddModal = () => {
        setEditingId( null );
        setForm( { title: "", date: "", type: "normal" } );
        setOpenModal( true );
    };

    const handleEdit = ( item ) => {
        setEditingId( item.id );
        setForm( {
            title: item.title,
            date: item.date,
            type: item.type,
        } );
        setOpenModal( true );
    };

    const handleSave = () => {
        if ( editingId ) {
            const updated = activities.map( ( item ) =>
                item.id === editingId ? { ...item, ...form } : item
            );
            setActivities( updated );
        } else {
            const newActivity = {
                id: activities.length + 1,
                ...form,
            };
            setActivities( [...activities, newActivity] );
        }

        setOpenModal( false );
        setEditingId( null );
        setForm( { title: "", date: "", type: "normal" } );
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
                        <p>School Time Table</p>
                    </div>
                    <p className='text-sm'>{dayInfo}</p>
                </div>

                {/* ✅ ADD BUTTON RIGHT SIDE */}
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 bg-green-600 text-white px-2 py-2 md:text-sm text-sm rounded-xl shadow hover:bg-green-700 transition"
                >
                    <FaPlus />
                    Add Activity
                </button>
            </div>


            <div className="p-6 max-w-6xl mx-auto">

                {/* HEADER */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            School Term Timetable
                        </h2>
                        <p className="text-gray-500 text-sm mt-1">
                            Manage all academic activities, events, and important dates
                        </p>
                    </div>


                </div>

                {/* TABLE */}
                <div className="bg-white shadow rounded-2xl overflow-hidden mb-10">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="p-4">Activity</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {activities.map( ( item ) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4 font-medium">{item.title}</td>
                                    <td className="p-4">{item.date}</td>
                                    <td className="p-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getStyle(
                                                item.type
                                            )}`}
                                        >
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => handleEdit( item )}
                                            className="flex items-center gap-1 text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
                                        >
                                            <FaEdit />
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ) )}
                        </tbody>
                    </table>
                </div>

                {/* MODAL */}
                {openModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
                        <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-lg">
                            <h3 className="text-xl font-semibold mb-4">
                                {editingId ? "Edit Activity" : "Add New Activity"}
                            </h3>

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Activity Title"
                                    value={form.title}
                                    onChange={( e ) =>
                                        setForm( { ...form, title: e.target.value } )
                                    }
                                    className="w-full border p-2 rounded-lg"
                                />

                                <input
                                    type="date"
                                    value={form.date}
                                    onChange={( e ) =>
                                        setForm( { ...form, date: e.target.value } )
                                    }
                                    className="w-full border p-2 rounded-lg"
                                />

                                <select
                                    value={form.type}
                                    onChange={( e ) =>
                                        setForm( { ...form, type: e.target.value } )
                                    }
                                    className="w-full border p-2 rounded-lg"
                                >
                                    <option value="normal">Normal</option>
                                    <option value="exam">Exam</option>
                                    <option value="event">Event</option>
                                    <option value="test">Test</option>
                                    <option value="pta">PTA</option>
                                    <option value="closing">Closing</option>
                                </select>

                                <div className="flex justify-end gap-3 pt-2">
                                    <button
                                        onClick={() => setOpenModal( false )}
                                        className="px-4 py-2 bg-gray-300 rounded-lg"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={handleSave}
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                    >
                                        {editingId ? "Update" : "Add"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ✅ DETAILED WRITE-UP SECTION */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl shadow-lg">
                    <h3 className="text-2xl font-bold mb-4 text-gray-800">
                        About the School Timetable System
                    </h3>

                    <p className="text-gray-700 leading-7 mb-4 text-justify">
                        This timetable management system is designed to help schools organize
                        and track all academic and extracurricular activities throughout the
                        term. It provides a centralized view of important events such as
                        resumption dates, mid-term tests, PTA meetings, cultural day
                        celebrations, examinations, and closing days.
                    </p>

                    <p className="text-gray-700 leading-7 mb-4 text-justify">
                        With this system, school administrators can easily add, update, and
                        manage activities in real time. Each activity is categorized with a
                        specific type, allowing users to quickly identify important events
                        such as examinations (highlighted in red), events (yellow), tests
                        (blue), PTA meetings (purple), and general activities (green).
                    </p>

                    <p className="text-gray-700 leading-7 mb-4 text-justify">
                        The intuitive interface ensures that all stakeholders—including
                        teachers, students, and parents—can stay informed about upcoming
                        school schedules. The addition of visual indicators and color coding
                        improves readability and helps prioritize critical academic dates.
                    </p>

                    <p className="text-gray-700 leading-7 mb-4 text-justify">
                        The system also supports dynamic updates through the "Add Activity"
                        and "Edit" features, enabling administrators to modify schedules as
                        needed without disrupting existing records. This flexibility ensures
                        that changes in academic planning can be reflected immediately.
                    </p>

                    <p className="text-gray-700 leading-7 text-justify">
                        Overall, this timetable system enhances school management efficiency,
                        improves communication, and ensures that all academic and social
                        activities are properly coordinated for a smooth and productive
                        academic term.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TimeTable;