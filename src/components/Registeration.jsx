import React from 'react'
import { Link } from 'react-router-dom'

function Registeration() {
  return (
     <div className="min-h-screen flex items-center justify-center bg-purple-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Customer Registration Form</h2>
        <p className="mb-4 text-center">
          Thank you for considering us to be your service provider. To ensure we give you the best experience, please complete the registration form below.
        </p>
        <form>
          <div className="mb-4">
            <label className="block text-gray-700">Name</label>
            <div className="flex space-x-2">
              <select className="w-1/4 p-2 border rounded">
                <option>Title</option>
                <option>Mr.</option>
                <option>Ms.</option>
                <option>Mrs.</option>
              </select>
              <input type="text" placeholder="First" className="w-1/2 p-2 border rounded" />
              <input type="text" placeholder="Last" className="w-1/2 p-2 border rounded" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Email <span className="text-red-500">*</span></label>
            <input type="email" required className="w-full p-2 border rounded" />
            <small className="text-gray-500">Your email will be used for identity confirmation.</small>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Mobile <span className="text-red-500">*</span></label>
            <input type="text" placeholder="### ### ####" required className="w-full p-2 border rounded" />
          </div>
          <div className='mb-4'>
            <label className='block text-gray-700'>Password <span className="text-red-500">*</span></label>
              <input type="password" placeholder='Password' required className='w-full p-2 border rounded'/>
          </div>
          <div className='mb-4'>
            <label className='block text-gray-700'>Confirm Password <span className="text-red-500">*</span></label>
              <input type="password" placeholder='Enter your password again..' required className='w-full p-2 border rounded'/>
          </div>
          {/* <div className="mb-4">
            <label className="block text-gray-700">Address</label>
            <input type="text" placeholder="Address" className="w-full p-2 border rounded" />
          </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="additionalInfo">
            Any other information you think we should know about?
          </label>
          <textarea
            id="additionalInfo"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            rows="4"
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Would you like to receive promotional material from us?*
          </label>
          <div className="flex items-center">
            <input type="radio" id="promoYes" name="promo" value="yes" className="mr-2" />
            <label htmlFor="promoYes" className="mr-4">Yes</label>
            <input type="radio" id="promoNo" name="promo" value="no" className="mr-2" />
            <label htmlFor="promoNo">No</label>
          </div>
        </div> */}

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Privacy and Consent*
          </label>
          <div className="flex items-center">
            <input type="checkbox" id="privacyConsent" required className="mr-2" />
            <label htmlFor="privacyConsent">
              We kindly ask you to read our <a href="#" className="text-blue-500">Client Privacy & Consent form</a> before submitting this form. Submitting this client registration form indicates that you have read and agree to the terms and conditions of privacy and other conditions set out.
            </label>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="eSignature">
            E-signature*
          </label>
          <div className="border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
            <svg height="60" width="200">
              <path d="M10 40 Q 95 10 180 40" stroke="black" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-gray-700 text-sm"><input type="checkbox" id="privacyConsent" required className="mr-2" />
            I hereby declare that the information submitted through the New Client Registration Form are true and correct to the best of my knowledge and belief.
          </p>
        </div>

        <Link to ="/login" className="flex items-center justify-center">
          <button type="submit" required className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
            REGISTER
          </button>
        </Link>
        </form>
      </div>
    </div>
  )
}

export default Registeration
