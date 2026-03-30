import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
const Classes = () => {
    const initialClasses = [
        "Nursery 1",
        "Nursery 2",
        "Primary 1",
        "Primary 2",
        "Primary 3",
        "Primary 4",
        "Primary 5",
        "Primary 6",
    ];

    const [classes, setClasses] = useState( initialClasses );
    const [showModal, setShowModal] = useState( false );
    const [editIndex, setEditIndex] = useState( null );
    const [className, setClassName] = useState( "" );

    // Open Add Modal
    const handleAdd = () => {
        setClassName( "" );
        setEditIndex( null );
        setShowModal( true );
    };

    // Open Edit Modal
    const handleEdit = ( index ) => {
        setClassName( classes[index] );
        setEditIndex( index );
        setShowModal( true );
    };

    // Save (Add or Update)
    const handleSave = () => {
        if ( !className.trim() ) {
            toast.error( "Class name cannot be empty" );
            return;
        }

        if ( editIndex !== null ) {
            const updated = [...classes];
            updated[editIndex] = className;
            setClasses( updated );
            toast.success( "Class updated successfully" );
        } else {
            setClasses( [...classes, className] );
            toast.success( "Class added successfully" );
        }

        setShowModal( false );
        setClassName( "" );
        setEditIndex( null );
    };

    // Delete
    const handleDelete = ( index ) => {
        if ( window.confirm( "Are you sure you want to delete this class?" ) ) {
            const updated = classes.filter( ( _, i ) => i !== index );
            setClasses( updated );
            toast.success( "Class deleted" );
        }
    };

    //dates 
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
                <ToastContainer />

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Manage Classes</h2>

                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 bg-yellow-600 text-white px-4 py-2 rounded shadow"
                    >
                        <FaPlus /> Add Class
                    </button>
                </div>

                {/* TABLE */}
                <div className="bg-white shadow rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left">#</th>
                                <th className="p-3 text-left">Class Name</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {classes.map( ( cls, index ) => (
                                <tr key={index} className="border-t">
                                    <td className="p-3">{index + 1}</td>
                                    <td className="p-3">{cls}</td>
                                    <td className="p-3 flex justify-center gap-4">
                                        <button
                                            onClick={() => handleEdit( index )}
                                            className="text-green-500"
                                        >
                                            <FaEdit />
                                        </button>

                                        <button
                                            onClick={() => handleDelete( index )}
                                            className="text-red-500"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ) )}
                        </tbody>
                    </table>
                </div>

                {/* MODAL */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white w-full max-w-md p-6 rounded-xl relative">
                            {/* CLOSE */}
                            <button
                                onClick={() => setShowModal( false )}
                                className="absolute top-3 right-3"
                            >
                                <IoClose size={22} />
                            </button>

                            <h2 className="text-xl font-bold mb-4">
                                {editIndex !== null ? "Edit Class" : "Add Class"}
                            </h2>

                            <input
                                type="text"
                                value={className}
                                onChange={( e ) => setClassName( e.target.value )}
                                placeholder="Enter class name"
                                className="w-full border p-2 rounded mb-4"
                            />

                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setShowModal( false )}
                                    className="px-4 py-2 bg-gray-300 rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleSave}
                                    className="px-4 py-2 bg-yellow-600 text-white rounded"
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* FOOTER WRITE-UP */}
                <div className="mt-10 text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">About Class Management</h3>
                    <p>
                        This section allows administrators to manage school class structures
                        from Nursery levels through Primary Six. You can add new classes,
                        update existing ones, or remove classes that are no longer in use.
                        Proper class organization helps streamline student allocation,
                        timetable scheduling, and academic tracking across the institution.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Classes;