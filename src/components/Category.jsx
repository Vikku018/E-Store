// import React from "react";
import office from "../assets/images/office.jpg";
import bedroom from "../assets/images/bedroom.jpeg";
import sofa from "../assets/images/sofa.webp";
import outdoor from "../assets/images/outdoor.jpg";
import mattress from "../assets/images/mattress.jpg";
import dining from "../assets/images/dining.jpg";
import { Link } from "react-router-dom";

function Category() {
  return (
    <div id="category" className="mx-40">
      <h1 className="text-4xl pt-20 pb-5">Shop By Category</h1>
      <div>
        <div className=" flex grid grid-cols-3 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div  className="h-70 w-full  relative items-center cursor-pointer">
            <img src={bedroom} alt="" className="h-full w-full" />
            <Link to = "/bedroom" className=" absolute top-0 left-0 text-xl text-white hover:bg-gray-500/50 w-full h-full flex justify-center items-center">BedRoom</Link>
          </div>
          <div className="h-70 w-full relative items-center cursor-pointer">
            <img src={sofa} alt="" className="h-full w-full" />
            <Link to = "/sofa" className=" absolute  top-0 left-0text-xl text-white hover:bg-gray-500/50 w-full h-full flex justify-center items-center">Sofa</Link>
          </div>
          <div className="h-70 w-full relative items-center cursor-pointer">
            <img src={office} alt="" className="h-full w-full" />
            <Link to = "/office" className=" absolute top-0 left-0 text-xl text-white hover:bg-gray-500/50 w-full h-full flex justify-center items-center">Gym</Link>
          </div>
          <div className="h-70 w-full relative items-center hover:shadow-xl/20">
            <img src={outdoor} alt="" className="h-full w-full" />
            <Link to = "/outdoor" className=" absolute top-0 left-0 text-xl text-white hover:bg-gray-500/50 w-full h-full flex justify-center items-center">OutDoor</Link>
          </div>
          <div className="h-70 w-full relative items-center cursor-pointer">
            <img src={mattress} alt="" className="h-full w-full" />
            <div className="absolute top-0 left-0 text-xl text-white hover:bg-gray-500/50 w-full h-full flex justify-center items-center">mattress</div>
          </div>
          <div className="h-70 w-full relative items-center cursor-pointer">
            <img src={dining} alt="" className="h-full w-full" />
            <Link to = "/dining" className=" absolute top-0 left-0 text-xl text-white hover:bg-gray-500/50 w-full h-full flex justify-center items-center">Dining</Link>
          </div>
        </div>

        {/* <div className="h-75 flex justify-evenly m-auto items-center">
          
        </div> */}

      </div>
    </div>
  );
}

export default Category


