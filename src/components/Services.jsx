import React from 'react'
import { FaShippingFast } from "react-icons/fa";
import { FaHandHoldingDollar } from "react-icons/fa6";
import { RiCustomerService2Fill } from "react-icons/ri";

function Services() {
  return (
    <div className='w-full py-20'>
      <div className='w-5/6 flex justify-around m-auto'>
      <div className='border rounded px-10 py-5 flex items-center'>
        <div><FaShippingFast className='text-red-600 text-5xl mr-3'/></div>
        <div>
            <p className='font-bold'>Free Shopping</p>
            <p className='text-gray-500'>Order above $200</p>
        </div>
      </div>
      <div className='border rounded px-10 py-5 flex items-center'>
        <div><FaHandHoldingDollar className='text-red-600 text-5xl mr-2'/></div>
        <div>
            <p className='font-bold'>Money Return</p>
            <p className='text-gray-500'>30 Days money return</p>
        </div>
      </div>
      <div className='border rounded px-10 py-5 flex items-center'>
        <div><RiCustomerService2Fill className='text-red-600 text-5xl mr-2'/></div>
        <div>
            <p className='font-bold'>24/7 Support</p>
            <p className='text-gray-500'>customer support</p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Services
