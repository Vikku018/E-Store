import React from 'react'
import { FaFacebook, FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div>
      <div className=' flex justify-evenly h-70 w-full pl-20 mt-20'>
      <div className=' h-60 w-90 flex flex-col justify-evenly '>
        <h3 className='text-4xl'><span className='text-red-500'>FATA</span>FAT</h3>
        <p>Lorem ipsum, dolor sit amet consectetur elit adipisicing . Ipsa, ipsum.</p>
        <div className='flex gap-4 text-2xl text-blue-900 h-10'>
        <a href="https://www.facebook.com" target='blank'><FaFacebook className=' hover:text-3xl cursor-pointer'/></a>
        <a href="https://www.twitter.com" target='blank'><FaTwitter className=' hover:text-3xl cursor-pointer'/></a>
        <a href="https://www.github.com" target='blank'><FaGithub  className=' hover:text-3xl cursor-pointer'/></a>
        <a href="https://www.linkedin.com" target='blank'><FaLinkedin  className=' hover:text-3xl cursor-pointer'/></a>
        </div>
      </div>
      <div className=' h-60 w-60 flex flex-col justify-evenly items-center'>
        <p className='font-bold text-gray-600 hover:text-[18px]'>SOLUTIONS</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Marketing</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Analytics</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Commerces</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Insights</p>
      </div>
      <div className=' h-60 w-60 flex flex-col justify-evenly items-center'>
      <p className='font-bold text-gray-600'>SUPPORT</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Pricing</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Documentation</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Guides</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>API status</p>
      </div>
      <div className=' h-60 w-60 flex flex-col justify-evenly items-center'>
      <p className='font-bold text-gray-600'>COMPANY</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>About</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Blog</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>JObs</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Press</p>
      </div>
      <div className=' h-60 w-60 flex flex-col justify-evenly items-center'>
      <p className='font-bold text-gray-600'>LEGAL</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Claim</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Privacy</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Policy</p>
        <p className='hover:text-[18px] cursor-pointer hover:text-gray-500'>Terms</p>
      </div>
      </div>

      <div className='h-15 w-full bg-blue-950 text-white pl-20 text-center flex items-center justify-center'>
        <p className=''>&copy; FATAFAT-All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
