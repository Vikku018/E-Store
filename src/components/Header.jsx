import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='flex justify-around item-center p-2'>
        <div className='text-3xl font-bold'><span className='text-red-600'>FATA</span>FAT</div>
        <div className='flex justify-between item-center border  rounded w-2/6'>
        <div className='px-2 py-2'><i class="fa-solid fa-magnifying-glass"></i></div>
        <div className='ml-2 w-full py-2'><input type="text" placeholder='search...' 
        className='outline-none'/></div>
        <div className='bg-orange-500 border px-5 py-2  text-white '>search</div>
        </div>
        <div className='flex text-s w-70 justify-between'>
        <div>
        <i className="fa-solid fa-heart px-2"><sup className='bg-red-500 rounded-full text-xs text-white px-1'>5</sup></i>
        <p>Wish list</p>
        </div>
         <Link to = "/bag"><i className="fa-solid fa-bag-shopping px-2"><sup className='bg-red-500 rounded-full text-xs text-white px-1'>5</sup></i>
        <p>Shopping Bag</p></Link>
        <div>
        <i className="fa-regular fa-user px-2"></i>
        <p>Account</p>
        </div>
        </div>
    </header>
  )
}

export default Header
