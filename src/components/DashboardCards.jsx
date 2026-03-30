import React from "react";
import { FaUserGraduate, FaChalkboardTeacher, FaBook, FaMoneyBill } from "react-icons/fa";

const DashboardCards = () => {
    const cards = [
        {
            title: "Total Students",
            value: 1200,
            icon: <FaUserGraduate className="text-blue-500" />,
            bg: "bg-blue-50",
            border: "border-blue-500",
        },
        {
            title: "Total Staff",
            value: 75,
            icon: <FaChalkboardTeacher className="text-green-500" />,
            bg: "bg-green-50",
            border: "border-green-500",
        },
        {
            title: "Total Classes",
            value: 18,
            icon: <FaBook className="text-purple-500" />,
            bg: "bg-purple-50",
            border: "border-purple-500",
        },
        {
            title: "Fees Collected",
            value: "₦2,500,000",
            icon: <FaMoneyBill className="text-amber-500" />,
            bg: "bg-amber-50",
            border: "border-amber-500",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className={`p-5 rounded-xl shadow-sm border border-gray-200 border-r-4 ${card.border} flex items-center justify-between ${card.bg}`}
                >
                    <div>
                        <p className="text-sm text-gray-500">{card.title}</p>
                        <h2 className="text-2xl font-bold text-gray-800">
                            {card.value}
                        </h2>
                    </div>

                    <div className="text-3xl">
                        {card.icon}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardCards;