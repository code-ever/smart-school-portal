import React from 'react'
import { Link } from "react-router-dom";

const QuckAlert = () => {
    const alert = [
        { id: 1, title: 'Unpaid school fees', number: 3, link: '/unpaid_fees' },
        { id: 2, title: 'New registered Student', number: 5, link: '/total_student' },
        { id: 3, title: 'New paid fees', number: 7, link: '/paid_fees' },
        { id: 4, title: 'Message from teachers', number: 8, link: '/messages' },
        { id: 5, title: 'Upcoming Exams', number: 2, link: '/exams' },
        { id: 6, title: 'New Notifications', number: 4, link: '/notifications' },
        { id: 7, title: 'Extra Data (won’t show)', number: 1, link: '/' },
    ];

    // Soft background colors
    const colors = [
        "bg-red-50 text-red-600",
        "bg-blue-50 text-blue-600",
        "bg-green-50 text-green-600",
        "bg-amber-50 text-amber-600",
        "bg-purple-50 text-purple-600",
        "bg-teal-50 text-teal-600",
    ];

    return (
        <div className="bg-white p-5 rounded-xl shadow-sm border mt-6">
            <p className="text-lg font-semibold text-gray-700 mb-4">
                Quick Alert
            </p>

            <div className="grid grid-cols-1 gap-y-2">
                {alert.slice(0, 6).map((item, index) => (
                    <Link
                        to={item.link}
                        key={item.id}
                        className={`p-4 rounded-lg text-sm font-medium transition hover:shadow-md ${colors[index % colors.length]}`}
                    >
                        {item.title}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default QuckAlert;