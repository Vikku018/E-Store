import React from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";
import aboutbg1 from "../assets/images/aboutbg1.jpg"
import aboutbg2 from "../assets/images/aboutbg2.jpg"
import aboutbg3 from "../assets/images/aboutbg3.png"
import aboutbg4 from "../assets/images/aboutbg4.jpg"

function About() {
  return (
    <div>
      <Header />
      <Navbar />
      <div>
        <div className="relative flex flex-col">
        <img src={aboutbg1} alt="" className="flex flex-col h-140 w-full" />
        {/* backdrop-blur-sm */}
        <div className="absolute flex flex-col justify-center items-center text-white h-140 w-full gap-9 bg-gray-700/30 ">
          <h1 className="text-7xl ">
            We believe <br /> we can all make <br />a difference.
          </h1>
          <p className="text-2xl"> Our way: Exceptional quality.</p>
          <p className="text-2xl">Ethical factories. Radical Transparency.</p>
        </div>
        </div>
        <div className="flex justify-center items-center h-130 bg-[#f9f2ec]">
          <div className="w-180 h-100 text-3xl flex justify-center items-center">
          <p>At Everlane, we want the right choice to be as easy as putting on a great T-shirt. That’s why we partner with the best, ethical factories around the world. Source only the finest materials. And share those stories with you—down to the true cost of every product we make. It’s a new way of doing things. We call it Radical Transparency.</p>
        </div>
        </div>
        <div className="flex h-150">
          <img src={aboutbg2} alt="" className="h-full w-190"/>
          <div className="flex flex-col justify-center  px-15 bg-[#d0bab5]">
            <p className="text-xl2 uppercase">Our Factories</p>
            <h1 className="text-4xl pb-7">Our ethical approach.</h1>
            <p className="text-xl1">We spend months finding the best factories around the world—the same ones that produce your favorite designer labels. We visit them often and build strong personal relationships with the owners. Each factory is given a compliance audit to evaluate factors like fair wages, reasonable hours, and environment. Our goal? A score of 90 or above for every factory.</p>
          </div>
        </div>
        <div className="w-full h-140">
          <img src={aboutbg3} alt=""  className="w-full h-140"/>
        </div>
        <div className="flex h-150">
          <div className="flex flex-col justify-center w-half px-15 bg-[#ddd9d5]">
            <p className="text-xl2 uppercase">Our QUALITY</p>
            <h1 className="text-4xl pb-7">Designed
to last.</h1>
            <p className="text-xl1">At Everlane, we’re not big on trends. We want you to wear our pieces for years, even decades, to come. That’s why we source the finest materials and factories for our timeless products— like our Grade-A cashmere sweaters, Italian shoes, and Peruvian Pima tees.</p>
          </div>
          <img src={aboutbg4} alt="" className="h-full w-190"/>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default About;
