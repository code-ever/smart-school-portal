import React, { useState } from 'react'
import { Link } from "react-router-dom"
import image from "../assets/loginimage.svg"

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className='bg-gray-100 min-h-screen flex items-center justify-center'>
            <div className='flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-6xl'>
                {/* Image */}
                <div className='md:w-1/2'>
                    <img src={image} alt="login" className='w-full h-full object-cover' />
                </div>

                {/* Form */}
                <div className='md:w-1/2 p-12 flex flex-col justify-center'>
                    <h2 className='text-3xl font-bold mb-8 uppercase'>User Authentication</h2>
                    <form>
                        <div className='mb-6'>
                            <label htmlFor="studentid" className='block mb-2 font-medium'>User ID</label>
                            <input
                                type="text"
                                name='studentid'
                                placeholder='Student ID'
                                className='w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
                            />
                        </div>

                        <div className='mb-2'>
                            <label htmlFor="password" className='block mb-2 font-medium'>Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                name='password'
                                placeholder='Password'
                                className='w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
                            />
                        </div>

                        {/* Show Password Toggle */}
                        <div className='mb-6 flex items-center gap-2'>
                            <input
                                type="checkbox"
                                id="showPassword"
                                checked={showPassword}
                                onChange={() => setShowPassword(!showPassword)}
                                className='accent-green-600'
                            />
                            <label htmlFor="showPassword" className='text-sm text-gray-700'>Show Password</label>
                        </div>

                        <div className='mb-6 text-start'>
                            <Link to='/' className='text-green-600 hover:underline'>Forget Password?</Link>
                        </div>
                        <div>
                            <button className='w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition'>
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login