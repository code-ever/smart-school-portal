import React, { useState, useEffect, useRef } from "react";
import { FiBell, FiMessageCircle, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { Link } from 'react-router-dom'
const Navbar = ( { toggleSidebar, isSidebarOpen } ) => {
  const [profileOpen, setProfileOpen] = useState( false );
  const [notifOpen, setNotifOpen] = useState( false );
  const [messageOpen, setMessageOpen] = useState( false );

  const profileRef = useRef( null );
  const notifRef = useRef( null );
  const messageRef = useRef( null );

  useEffect( () => {
    const handleClickOutside = ( event ) => {
      if ( profileRef.current && !profileRef.current.contains( event.target ) ) setProfileOpen( false );
      if ( notifRef.current && !notifRef.current.contains( event.target ) ) setNotifOpen( false );
      if ( messageRef.current && !messageRef.current.contains( event.target ) ) setMessageOpen( false );
    };
    document.addEventListener( "mousedown", handleClickOutside );
    return () => document.removeEventListener( "mousedown", handleClickOutside );
  }, [] );

  return (
    <>
      <div className="bg-green-600 text-white px-4 md:px-6 py-3 fixed top-0 w-full flex justify-between items-center shadow-md z-50">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-4">
          <button className="md:hidden text-white" onClick={toggleSidebar}>
            {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <div className="text-lg md:text-xl font-bold whitespace-nowrap">
            <p className="flex items-center"> 🎓<b className=" hidden md:flex"> School Dashboard</b></p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-2 ">
          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen( !notifOpen )}
              className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-green-500 transition"
            >
              <FiBell size={22} />
              <span className="absolute top-0 right-0 -translate-x-1/4 -translate-y-1/4 bg-red-500 text-xs w-4 h-4 flex items-center justify-center rounded-full text-white">
                3
              </span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white text-black w-64 rounded-lg shadow-lg overflow-hidden z-50">
                <ul className="text-sm">
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">New assignment posted</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Exam schedule updated</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Event reminder</li>
                </ul>
              </div>
            )}
          </div>

          {/* Messages */}
          <div className="relative" ref={messageRef}>
            <button
              onClick={() => setMessageOpen( !messageOpen )}
              className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-green-500 transition"
            >
              <FiMessageCircle size={22} />
              <span className="absolute top-0 right-0 -translate-x-1/4 -translate-y-1/4 bg-yellow-400 text-xs w-4 h-4 flex items-center justify-center rounded-full text-black">
                5
              </span>
            </button>

            {messageOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white text-black w-64 rounded-lg shadow-lg overflow-hidden z-50">
                <ul className="text-sm">
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Message from Admin</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Message from Teacher</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Message from Student</li>
                </ul>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen( !profileOpen )}
              className="flex items-center gap-2 p-1 rounded hover:bg-green-500 transition"
            >
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <span className="hidden md:block">Hillary</span>
              <FiChevronDown size={18} />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white text-black w-48 rounded-lg shadow-lg overflow-hidden z-50">
                <ul className="text-sm">
                  <Link to='/studentSettings'><li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</li></Link>
                  {/* <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li> */}
                  <li className="px-4 py-2 hover:bg-red-100 text-red-600 cursor-pointer">Logout</li>
                </ul>
              </div>
            )}
          </div>
        </div>

      </div>

    </>
  );
};

export default Navbar;