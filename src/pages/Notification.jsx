import React, { useEffect, useState } from "react";
import { FaEnvelopeOpen, FaEnvelope, FaReply } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaHome, FaPlus } from "react-icons/fa";
const Notification = () => {
    const [notifications, setNotifications] = useState( [
        {
            id: 1,
            title: "School Update",
            message: "Parents meeting will hold on Friday at 10am.",
            read: false,
            replies: [],
        },
        {
            id: 2,
            title: "Exam Reminder",
            message: "Your exam starts next week. Prepare well.",
            read: false,
            replies: [],
        },
    ] );

    const [selected, setSelected] = useState( null );
    const [response, setResponse] = useState( "" );

    // OPEN NOTIFICATION
    const openNotification = ( notif ) => {
        const updated = notifications.map( ( n ) =>
            n.id === notif.id ? { ...n, read: true } : n
        );
        setNotifications( updated );
        setSelected( { ...notif, read: true } );
    };

    const sendReply = () => {
        if ( !response.trim() ) return;

        const updated = notifications.map( ( n ) =>
            n.id === selected.id
                ? { ...n, replies: [...n.replies, response] }
                : n
        );

        setNotifications( updated );
        setResponse( "" );
        alert( "Response sent!" );
    };
    //date
    const [dayInfo, setDayInfo] = useState();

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
                    <p className='text-sm uppercase font-serif'>Notification</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto p-6">

                <h1 className="text-2xl font-bold mb-6">Notifications</h1>

                {/* LIST */}
                <div className="bg-white shadow rounded-lg divide-y">

                    {notifications.map( ( notif ) => (
                        <div
                            key={notif.id}
                            onClick={() => openNotification( notif )}
                            className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                        >
                            <div className="flex items-center gap-3">
                                {notif.read ? (
                                    <FaEnvelopeOpen className="text-green-600" />
                                ) : (
                                    <FaEnvelope className="text-blue-600" />
                                )}

                                <div>
                                    <p className="font-semibold">{notif.title}</p>
                                    <p className="text-sm text-gray-500 truncate w-64">
                                        {notif.message}
                                    </p>
                                </div>
                            </div>

                            <span
                                className={`text-xs px-2 py-1 rounded ${notif.read
                                        ? "bg-green-100 text-green-600"
                                        : "bg-blue-100 text-blue-600"
                                    }`}
                            >
                                {notif.read ? "Read" : "Unread"}
                            </span>
                        </div>
                    ) )}

                </div>

                {/* MODAL VIEW */}
                {selected && (
                    <div className="fixed inset-0 bg-black/70 bg-opacity-40 flex justify-center items-center p-4 z-50">

                        <div className="bg-white w-full max-w-xl rounded-lg shadow-lg p-6">

                            {/* HEADER */}
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-bold">{selected.title}</h2>

                                <span className="text-sm px-2 py-1 rounded bg-green-100 text-green-600">
                                    {selected.read ? "Read" : "Unread"}
                                </span>
                            </div>

                            {/* MESSAGE */}
                            <p className="text-gray-700 mb-4">{selected.message}</p>

                            {/* RESPONSES HISTORY */}
                            {selected.replies.length > 0 && (
                                <div className="mb-4">
                                    <h3 className="font-semibold mb-2">Replies:</h3>
                                    <ul className="space-y-2 text-sm">
                                        {selected.replies.map( ( rep, i ) => (
                                            <li key={i} className="bg-gray-100 p-2 rounded">
                                                {rep}
                                            </li>
                                        ) )}
                                    </ul>
                                </div>
                            )}

                            {/* RESPONSE INPUT */}
                            <div className="border-t pt-4">
                                <label className="text-sm font-medium flex items-center gap-2 mb-2">
                                    <FaReply /> Respond
                                </label>

                                <textarea
                                    value={response}
                                    onChange={( e ) => setResponse( e.target.value )}
                                    placeholder="Type your response..."
                                    className="w-full border p-2 rounded mb-3"
                                />

                                <div className="flex justify-between">

                                    <button
                                        onClick={() => setSelected( null )}
                                        className="px-4 py-2 bg-gray-400 text-white rounded"
                                    >
                                        Close
                                    </button>

                                    <button
                                        onClick={sendReply}
                                        className="px-4 py-2 bg-blue-600 text-white rounded flex items-center gap-2"
                                    >
                                        <FaReply />
                                        Send Reply
                                    </button>

                                </div>
                            </div>

                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default Notification;