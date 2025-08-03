import React from 'react'
import Loginn from "../assets/images/Loginn.jpg"
import { Link } from 'react-router-dom'
import Header from './Header'
import Navbar from './Navbar'

function Login() {
  return (
    <div >
        <Header />
        <Navbar />
    
        <div className=" relative flex flex-col items-center justify-center bg-opacity-50 rounded-lg shadow-lg h-[630px] w-full">
            <img src={Loginn} alt="" className='h-full w-full'/>
            
            <div className=' absolute h-110 w-90 bg-transparent shadow-xl/60 pl-5 pt-10'>
                <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>
                <form>
                <div className="mb-4">
                    <label for="userId" className="block text-sm font-medium text-black">User Id</label>
                    <input type="text" name="userId" className="mt-1 block w-70 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:border-indigo-500 sm:text-sm" />
                </div>
                <div className="mb-4">
                    <label for="password" className="block text-sm font-medium text-black">Password</label>
                    <input type="password" name="password" className="mt-1 block w-70 px-3 py-2 border border-gray-300 rounded-md shadow-sm  focus:border-indigo-500 sm:text-sm" />
                </div>
                <div className="flex items-center mb-4">
                    <input type="checkbox" id="rememberMe" name="rememberMe" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                    <label for="rememberMe" className="ml-2 block text-sm text-red-900">Remember Me</label>
                
                    <a href="#" className="text-sm text-green-600 hover:text-green-800 pl-25">Forget password</a>
                </div>
                <Link to="/" className="flex items-center justify-center mb-4 py-5">
                    <button type="submit" className="w-60 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-700">Log in</button>
                </Link>
                <div className="text-center">
                    <p className="text-sm text-white">Don't have an account? <Link to="/registeration" className="text-yellow-600 hover:text-yellow-800">Registration</Link></p>
                </div>
            </form>
            </div>
        </div>
   
    </div>
  )
}

export default Login
