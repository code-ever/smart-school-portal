import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaHome, FaPlus } from "react-icons/fa";
const StudentSettings = () => {
    const [form, setForm] = useState( {
        fullName: "John Doe",
        username: "johndoe123",
        gender: "Male",
        dob: "2010-01-01",
        state: "Enugu",
        studentClass: "Primary 3",
        parentName: "Parent name",
        parentPhone: "08012345678",
        emailNotifications: true,
        pushNotifications: true,
        photo: null,
    } );

    const [showPasswordModal, setShowPasswordModal] = useState( false );
    const [showEditModal, setShowEditModal] = useState( false );

    // ✅ Get initials for avatar
    const getInitials = ( name ) => {
        if ( !name ) return "U";
        const names = name.trim().split( " " );
        return names.length > 1
            ? names[0][0] + names[1][0]
            : names[0][0];
    };

    const handleImageChange = ( e ) => {
        if ( e.target.files && e.target.files[0] ) {
            setForm( { ...form, photo: e.target.files[0] } );
        }
    };

    const toggleSwitch = ( key ) => {
        setForm( { ...form, [key]: !form[key] } );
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
                    <p className='text-sm uppercase font-serif'>Settings</p>
                </div>
            </div>
            <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
                <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">

                    {/* HEADER */}
                    <div className="flex flex-col md:flex-row items-center gap-4">

                        {/* PROFILE IMAGE / AVATAR */}
                        <div className="relative">
                            {form.photo ? (
                                <img
                                    src={URL.createObjectURL( form.photo )}
                                    alt="profile"
                                    className="w-28 h-28 rounded-full object-cover border"
                                />
                            ) : (
                                <div className="w-28 h-28 rounded-full bg-yellow-600 flex items-center justify-center text-white text-3xl font-bold border">
                                    {getInitials( form.fullName )}
                                </div>
                            )}

                            {/* EDIT ICON */}
                            <label className="absolute bottom-0 right-0 bg-yellow-600 p-2 rounded-full cursor-pointer shadow-md hover:scale-105 transition">
                                <FaEdit className="text-white w-3 h-3" />
                                <input type="file" className="hidden" onChange={handleImageChange} />
                            </label>
                        </div>

                        {/* NAME + BUTTONS */}
                        <div className="text-center md:text-left flex-1">
                            <h2 className="text-xl font-bold">{form.fullName}</h2>
                            <p className="text-gray-500">@{form.username}</p>

                            <div className="flex flex-col sm:flex-row gap-3 mt-4">
                                <button
                                    onClick={() => setShowPasswordModal( true )}
                                    className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-900 transition"
                                >
                                    Change Password
                                </button>

                                <button
                                    onClick={() => setShowEditModal( true )}
                                    className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                                >
                                    Edit Details
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* DETAILS DISPLAY */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">

                        <div>
                            <p className="text-gray-500">Full Name</p>
                            <p className="font-medium">{form.fullName}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Gender</p>
                            <p className="font-medium">{form.gender}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Date of Birth</p>
                            <p className="font-medium">{form.dob}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">State</p>
                            <p className="font-medium">{form.state}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Class</p>
                            <p className="font-medium">{form.studentClass}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Parent Name</p>
                            <p className="font-medium">{form.parentName}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Parent Phone</p>
                            <p className="font-medium">{form.parentPhone}</p>
                        </div>
                    </div>

                    {/* NOTIFICATIONS */}
                    <div className="mt-8 border-t pt-6 space-y-4">

                        <div className="flex justify-between items-center">
                            <span>Email Notifications</span>
                            <button
                                onClick={() => toggleSwitch( "emailNotifications" )}
                                className={`w-12 h-6 flex items-center rounded-full p-1 ${form.emailNotifications ? "bg-yellow-600" : "bg-gray-300"
                                    }`}
                            >
                                <div
                                    className={`bg-white w-4 h-4 rounded-full shadow transform ${form.emailNotifications ? "translate-x-6" : ""
                                        }`}
                                />
                            </button>
                        </div>

                        <div className="flex justify-between items-center">
                            <span>App Notifications</span>
                            <button
                                onClick={() => toggleSwitch( "pushNotifications" )}
                                className={`w-12 h-6 flex items-center rounded-full p-1 ${form.pushNotifications ? "bg-yellow-600" : "bg-gray-300"
                                    }`}
                            >
                                <div
                                    className={`bg-white w-4 h-4 rounded-full shadow transform ${form.pushNotifications ? "translate-x-6" : ""
                                        }`}
                                />
                            </button>
                        </div>

                    </div>
                </div>

                {/* PASSWORD MODAL */}
                {showPasswordModal && (
                    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
                        <div className="bg-white p-6 rounded-lg w-full max-w-md">
                            <h3 className="font-bold mb-4">Change Password</h3>

                            <input type="password" placeholder="Old Password" className="w-full border p-2 mb-3 rounded" />
                            <input type="password" placeholder="New Password" className="w-full border p-2 mb-3 rounded" />
                            <input type="password" placeholder="Confirm Password" className="w-full border p-2 mb-4 rounded" />

                            <div className="flex justify-end gap-2">
                                <button onClick={() => setShowPasswordModal( false )} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
                                <button className="bg-yellow-600 text-white px-4 py-2 rounded">Save</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* EDIT MODAL */}
                {showEditModal && (
                    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
                        <div className="bg-white p-6 rounded-lg w-full max-w-lg">
                            <h3 className="font-bold mb-4">Edit Details</h3>

                            <input
                                type="text"
                                value={form.fullName}
                                onChange={( e ) => setForm( { ...form, fullName: e.target.value } )}
                                className="w-full border p-2 mb-3 rounded"
                            />

                            <input
                                type="text"
                                value={form.parentName}
                                onChange={( e ) => setForm( { ...form, parentName: e.target.value } )}
                                className="w-full border p-2 mb-3 rounded"
                            />

                            <input
                                type="tel"
                                value={form.parentPhone}
                                onChange={( e ) => setForm( { ...form, parentPhone: e.target.value } )}
                                className="w-full border p-2 mb-4 rounded"
                            />

                            <div className="flex justify-end gap-2">
                                <button onClick={() => setShowEditModal( false )} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
                                <button className="bg-yellow-600 text-white px-4 py-2 rounded">Save</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentSettings;