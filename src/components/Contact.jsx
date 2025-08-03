import React from 'react'
import Header from './Header'
import Navbar from './Navbar'
import Footer from "./Footer"

function contact() {
  return (
    <div>
        <Header />
        <Navbar />
      <div className='bg-gray-300 text-gray-900'>
      <div className='mx-auto p-8'>
        <h1 className='text-3xl font-bold text-center mb-6'>Contact Our Friendly Team</h1>
        <p className='text-center text-gray-600 mb-8'>Let us know how we can help.</p>
        {/* grid md:grid-cols-2 */}
        <div className='grid gap-6 grid-cols-2'>
            <div className='bg-white p-6 rounded-lg w-full'>
                <h2 className='text-xl font-semibold'>Chat to Sales</h2>
                <p className='text-gray-600'>Speak to our friendly team.</p>
                <p className='text-blue-500'>Saleshelp@gmail.com</p>
            </div>

            <div className='bg-white p-6 rounded-lg shadow-md w-full'>
                <h2 className='text-xl font-semibold'>Chat to Support</h2>
                <p className='text-gray-600'>We're here to help.</p>
                <a href="mailto: vikkukumar664400@gmail.com" className='text-blue-500'>help@gmail.com</a>
            </div>

            <div className='bg-white p-6 rounded-lg shadow-md w-full'>
                <h2 className='text-xl font-semibold'>Visit Us</h2>
                <p className='text-gray-600'>Visit our office HQ.</p>
                <a href="https://www.google.co.in/maps/place/Briztech+Infosysytems+Pvt+Ltd+-+Computer+Training/@23.3735809,85.3348519,17z/data=!3m1!4b1!4m6!3m5!1s0x39f4e1a34c62fd6f:0x87cba1f167f8cb82!8m2!3d23.3735809!4d85.3374268!16s%2Fg%2F11lsq3sm58?entry=ttu&g_ep=EgoyMDI1MDUwNi4wIKXMDSoASAFQAw%3D%3D" target='blank'><p className='text-blue-500'>View on Google Maps</p></a>
            </div>

            <div className='bg-white p-6 rounded-lg shadow-md w-full'>
                <h2 className='text-xl font-semibold'>Call Us</h2>
                <p className='text-gray-600 font-bold'>Mon-Fri from 8am to 5pm.</p>
                <p className='text-blue-500'>+91 7489465858</p>
            </div>
        </div>

        <div className='bg-white p-6 rounded-lg shadow-md mt-8'>
            <h2 className='text-xl font-semibold'>Frequently Asked Questions</h2>
            <p className='text-gray-600'>Is there a free trial available?</p>
            <textarea name="" id="" rows="4" cols="50" className='border'></textarea>
        </div>
    </div>
      </div>
      <Footer />
    </div>
  )
}
//map, gmail

export default contact
