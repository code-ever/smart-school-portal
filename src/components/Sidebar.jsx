import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaCalendarAlt,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaRegFileAlt,
  FaPenFancy,
  FaUserPlus,
  FaPalette,
  FaFileInvoice
} from "react-icons/fa";
import { MdOutlineAssignmentTurnedIn } from "react-icons/md";
import { FiX } from "react-icons/fi";

const Sidebar = ( { isOpen, closeSidebar } ) => {
  const datas = [
    { name: "Dashboard", link: "/", icon: <FaHome /> },
    { name: "Register Student", link: "/register-student", icon: <FaUserPlus /> },
    { name: "Settings / Branding", link: "/studentSettings", icon: <FaPalette /> },
    { name: "Reports", link: "/report", icon: <FaFileInvoice /> },
    { name: "Manage Teachers", link: "/manage-techaers", icon: <FaChalkboardTeacher /> },
    { name: "Manage Students", link: "/manage-student", icon: <FaUserGraduate /> },
    { name: "Classes", link: "/manage-classes", icon: <FaBook /> },
    { name: "Attendance", link: "/manage-attendance", icon: <MdOutlineAssignmentTurnedIn /> },
    { name: "Timetable", link: "/time-table", icon: <FaCalendarAlt /> },
    { name: "Assignments", link: "/assignment", icon: <FaPenFancy /> },
    { name: "Upload Results", link: "/upload-result", icon: <FaRegFileAlt /> },
    { name: "Send to Parents", link: "/send-to-prents-result", icon: <FaUserGraduate /> },
    { name: "View Results", link: "/view-result", icon: <FaRegFileAlt /> },
    { name: "Exam", link: "/exam", icon: <FaPenFancy /> },
    { name: "Notifications", link: "/notification", icon: <FaBell /> },
    { name: "Messages", link: "/message", icon: <FaRegFileAlt /> },
    // { name: "Settings", link: "/settings", icon: <FaCog /> },
  ];

  return (
    <>
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white flex flex-col shadow-lg z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Mobile Close Button */}
        <div className="flex justify-end p-4 md:hidden">
          <button onClick={closeSidebar}>
            <FiX size={24} />
          </button>
        </div>

        {/* Logo */}
        <div className="p-5 border-b border-green-600 hidden md:block">
          <h1 className="text-xl font-bold">🌱 Green Smart School</h1>
          <p className="text-sm text-green-200">Primary Portal</p>
        </div>

        {/* Menu */}
        <div className="flex-1 p-4 space-y-2 overflow-y-auto">
          {datas.map( ( item, index ) => (
            <NavLink
              key={index}
              to={item.link}
              className={( { isActive } ) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive ? "bg-white text-green-700 font-semibold" : " hover:bg-amber-500"
                }`
              }
              onClick={closeSidebar}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ) )}
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-green-600">
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-500 transition">
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black opacity-30 z-40 md:hidden" onClick={closeSidebar} />}
    </>
  );
};

export default Sidebar;