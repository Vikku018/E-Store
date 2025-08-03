import React from "react";
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <div className="bg-orange-500 flex justify-around items-center text-white">
      <div className="group bg-white text-black py-2 px-5 border">
        <div className="flex menu hover">
          <p>
            <i class="fa-solid fa-bars mr-2"></i>
          </p>
          <p>All Categories</p>
        </div>
        <div className="invisible text-sm font-normal absolute mt-2 -ml-5 shadow-lg group-hover:visible z-10 bg-white">
          <Link to="/bedroom"><div className="hover:bg-gray-200 py2 pl-2 pr-18">
            <i className="fa-solid fa-bed mr-2 text-pink-700"></i>Bedroom
          </div></Link>
          <Link to="/sofa"><div className="hover:bg-gray-200 py2 pl-2 pr-18">
            <i className="fa-solid fa-couch mr-2 text-pink-700"></i>Sofa
          </div></Link>
          <Link to="/office"><div className="hover:bg-gray-200 py2 pl-2 pr-18">
            <i className="fa-regular fa-building mr-2 text-pink-700"></i>Gym
          </div></Link>
          <Link to="/outdoor"><div className="hover:bg-gray-200 py2 pl-2 pr-18">
            <i className="fa-solid fa-person-hiking mr-2 text-pink-700"></i>
            Outdoor
          </div></Link>
          <Link to="/mattress"><div className="hover:bg-gray-200 py2 pl-2 pr-18">
            <i className="fa-solid fa-mattress-pillow mr-2 text-pink-700"></i>
            Mattress
          </div></Link>
          <Link to="/dining"><div className="hover:bg-gray-200 py2 pl-2 pr-18">
            <i className="fa-solid fa-utensils mr-2 text-pink-700"></i>Dining
          </div></Link>
        </div>
      </div>
      <div className="flex w-3/6">
        <Link to ="/" className="mx-5 text-gray-300 hover:text-white">Home</Link>
        <Link to="/category" className="mx-5 text-gray-300 hover:text-white">Shop</Link>
        <Link to ="/about" className="mx-5 text-gray-300 hover:text-white">About us</Link>
        <Link to ="/contact" className="mx-5 text-gray-300 hover:text-white">Contact us</Link>
      </div>
      <div className="flex">
        <Link to ="/login" className="mx-5 text-gray-300 hover:text-white">Login</Link>
        <p className="mx-5 text-gray-300 mx-1">/</p>
        <Link to="/registeration" className="mx-5 text-gray-300 hover:text-white">Register</Link>
      </div>
    </div>
  );
}

export default Navbar;
