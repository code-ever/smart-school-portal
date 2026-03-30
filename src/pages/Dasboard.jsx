import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
import { FaHome, FaPlus } from "react-icons/fa";
import DashboardCards from "../components/DashboardCards";
import Chart from '../components/Ui/Chart';
import QuckAlert from '../components/Ui/QuckAlert';
import CurrentStudent from '../components/Ui/CurrentStudent';

const Dashboard = () => {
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
            {/* Header */}
            <div className='bg-white py-4 p-4'>
                <div className='flex justify-between items-center'>
                    <div className='text-gray-600'>
                        <p>Admin Dashboard</p>
                        <p className='text-sm'>{dayInfo}</p>
                    </div>
                    <div className='flex items-center gap-x-2 bg-amber-500 p-2 rounded-md'>
                        <FaPlus />
                        <Link to="/register-student">Register New Student</Link>
                    </div>
                </div>
            </div>

            {/* Breadcrumb */}
            <div className='py-4 p-4 font-serif'>
                <div className="flex gap-x-3 items-center text-gray-600">
                    <Link to='/'><FaHome className="text-amber-500" /></Link> /
                    <p className='text-sm'>Dashboard</p>
                </div>

                <div className="flex mt-4 text-2xl md:text-4xl">
                    <p>Welcome back, Login user 👋</p>
                </div>
            </div>

            {/* ✅ Cards (Admin Only) */}
            <div className="p-4">
                {is_admin && <DashboardCards />}
            </div>

            <div className='grid md:grid-cols-2 m-4'>
                <div>
                    <Chart />
                </div>
                <div>
                    <QuckAlert />
                </div>
            </div>

            {/* new student */}
            <div className=' m-4'>
                <CurrentStudent />
            </div>
        </div>
    )
}

export default Dashboard;