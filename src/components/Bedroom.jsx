import React, { useState } from 'react'
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import { FaHeart } from "react-icons/fa";
import mattress1 from '../assets/bedroom/mattress1.webp'
import mattress2 from '../assets/bedroom/mattress2.webp'
import bedsheet1 from '../assets/bedroom/bedsheet1.webp'
import bedsheet2 from '../assets/bedroom/bedsheet2.webp'
import collapsible from '../assets/bedroom/collapsible.webp'
import dressingtable1 from '../assets/bedroom/dressingtable1.webp'
import dressingtable2 from '../assets/bedroom/dressingtable2.webp'
import tvset from '../assets/bedroom/tvset.webp'
import doormat1 from '../assets/bedroom/doormat1.webp'
import doormat2 from '../assets/bedroom/doormat2.webp'
import curtains1 from '../assets/bedroom/curtains1.webp'
import curtains2 from '../assets/bedroom/curtains2.webp'
import wallclock1 from '../assets/bedroom/wallclock1.webp'
import wallclock2 from '../assets/bedroom/wallclock2.webp'
import ceilinglamp1 from '../assets/bedroom/ceilinglamp1.webp'
import ceilinglamp2 from '../assets/bedroom/ceilinglamp2.webp'


function Bedroom() {
    const [isFav, setFav] = useState (false);
    const favButton = ()=>{
        setFav(!isFav);
    };
  return (
    <div className="bg-gray-100 border">
        <Header />
        <Navbar />
      <div className="container mx-auto p-6 pl-30">
        <h1 className="text-3xl font-bold mb-3 ">Bedroom Furniture</h1>
        <p className='font-bold mb-6 text-gray-600'>India Ka Furniture Studio ReVamp Bedroom</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/*  Shirt Cards  */}
            <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={mattress1} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Kurlon Inspire Mattress</h2>
                <p className="text-gray-600">Sleepwell Dual Reversible 5 inch King High Density (HD)...</p>
                <p className="text-gray-400 text-xl2">L x W: 72 inch x 70 inch</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹10,515</span> <span className="line-through text-gray-500 pr-3">14,276</span> 26% off 

                <button onClick={favButton} style={{"border":"none", "background":"transparent"}}>
                    { isFav? <FaHeart   className='text-3xl ml-15' style={{"color":"red"}}/>: <FaHeart  className='text-3xl ml-15' style={{"color":"gray"}}/>}
                    </button>

                    </p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={tvset} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">TvSet</h2>
                <p className="text-gray-600">ANIKAA Laura Engineered Wood TV Entertainment Unit</p>
                <p className="text-gray-400 text-xl2">Finish Color - Walnut White, DIY(Do-It-Yourself)</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹4,399</span> <span className="line-through text-gray-500 pr-3">₹10,678</span> 58% off<FaHeart   className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={dressingtable1} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Walnut Wood</h2>
                <p className="text-gray-600">SPACEWOOD Harmony Engineered Wood Dressing Table</p>
                <p className="text-gray-400 text-xl2">Finish Color - , VERMOUNT, Knock Down</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹12,002</span> <span className="line-through text-gray-500 pr-3">₹32,488</span> 61% off<FaHeart   className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={mattress2} alt="SHOWOFF" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">SHOWOFF</h2>
                <p className="text-gray-600">RAJASTHAN HANDLOOM Soft Cotton Multicolour 6X4ft Mattre...</p>
                <p className="text-gray-400 text-xl2">L x W: 72 inch x 48 inch</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,439</span> <span className="line-through text-gray-500 pr-3">₹3,999</span> 64% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>



             <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={bedsheet2} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Bombay Dyeing</h2>
                <p className="text-gray-600">Story@home 144 TC Cotton Double Printed Flat Bedsheet</p>
                <p className="text-gray-400 text-xl2">Pack of 1, Blue and white</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹724</span> <span className="line-through text-gray-500 pr-3">2,476</span> 71% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={bedsheet1} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Jaipur Fabric</h2>
                <p className="text-gray-600">Cosito 144 TC Cotton Double Jaipuri Prints Flat Bedsheet ..</p>
                <p className="text-gray-400 text-xl2">Pack of 1, Grey, Multicolor</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹275</span><span className="line-through text-gray-500 pr-3">₹1499</span> 81% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={collapsible} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Venaom</h2>
                <p className="text-gray-600">CONTINENTAL 6+2 Shelves Portable 88130 PP Collapsible</p>
                <p className="text-gray-400 text-xl2">Finish Color - Brown, DIY(Do-It-Yourself)</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹850</span> <span className="line-through text-gray-500 pr-3">₹4,488</span> 64% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={dressingtable2} alt="SHOWOFF Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Redwood</h2>
                <p className="text-gray-600">Craftware Craftware Curved Wooden Floating Nightstand,W...</p>
                <p className="text-gray-400 text-xl2">Finish Color - , walnut, Pre-assembled</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,439</span> <span className="line-through text-gray-500 pr-3">₹3,999</span> 64% off <FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>


            
            <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={ceilinglamp2} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Kurlon Inspire Mattress</h2>
                <p className="text-gray-600">Bemisall Chandelier Ceiling Lamp</p>
                <p className="text-gray-400 text-xl2">Gold, Clear</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,733</span> <span className="line-through text-gray-500 pr-3">8,999</span> 80% off <FaHeart   className='text-3xl text-black ml-15 hover:color-red-600 focus:fill-red-600 cursor-pointer'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={wallclock2} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">TvSet</h2>
                <p className="text-gray-600">DECOR WISHES Analog 61 cm X 23 cm Wall Clock</p>
                <p className="text-gray-400 text-xl2">Gold, Without Glass, Standard</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,412</span> <span className="line-through text-gray-500 pr-3">₹5,000</span> 71% off<FaHeart   className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={ceilinglamp1} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Ceiling Lamp</h2>
                <p className="text-gray-600">Adwait Modern Crystal Chandelier Chandelier Ceiling Lamp</p>
                <p className="text-gray-400 text-xl2">Black, Gold</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹3,353</span> <span className="line-through text-gray-500 pr-3">₹12,999</span> 74% off<FaHeart   className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={wallclock1} alt="SHOWOFF" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Wall Clock</h2>
                <p className="text-gray-600">R&P ENTERPRISE Analog 65 cm X 35 cm Wall Clock</p>
                <p className="text-gray-400 text-xl2">Black, Red, Without Glass, Standard</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹219</span> <span className="line-through text-gray-500 pr-3">₹2,616</span> 91% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>



             <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={curtains2} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Door Curtains</h2>
                <p className="text-gray-600">Ville Style 214 cm (7 ft) Polyester Semi Transparent Door Curtains</p>
                <p className="text-gray-400 text-xl2">Floral, Green</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹396</span> <span className="line-through text-gray-500 pr-3">1,599</span> 65% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center  pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={doormat2} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Jute Door Matc</h2>
                <p className="text-gray-600">Saral Home Jute Door Mat</p>
                <p className="text-gray-400 text-xl2">Multicolor, Medium, Pack of 3</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹599</span><span className="line-through text-gray-500 pr-3">₹899</span> 33% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center  pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={curtains1} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Curtains</h2>
                <p className="text-gray-600">Ultica Fab 274 cm (9 ft) Polyester Blackout Long Door Curtains</p>
                <p className="text-gray-400 text-xl2">Printed, Aqua</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1541</span> <span className="line-through text-gray-500 pr-3">₹2,899</span> 46% off<FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center  pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={doormat1} alt="SHOWOFF Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Door Mat</h2>
                <p className="text-gray-600">GRISHVA Microfiber Door Mat</p>
                <p className="text-gray-400 text-xl2">Blue, Medium, Pack of 2</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹269</span> <span className="line-through text-gray-500 pr-3">₹899</span> 70% off <FaHeart   className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>
        </div>
        <div className='mt-10 w-full shadow-md bg-white'>
            <p className='text-blue-400 text-[13px] ml-4 pt-9'>Intex Sofas ,furlay Sofas ,TREVI Sofas ,Diwans & Settees ,ARRA Sofas ,Westido Sofas ,Sofas & Sectionals ,VW Sofas ,Mezire Sofas ,Sofame Sofas ,gnanitha Sofas ,Sofa Sets ,Inflatable Sofas ,KSC Sofas ,Sleepyhead Sofas ,Nilkamal Sofas ,Durian Sofas ,Furniture ,GTC Sofas ,Flipkart Perfect Homes Sofas</p>
            <h1 className='text-1xl text-gray-400 ml-4'>Office Study Tables and More for a Proper Work Space at Home</h1>
            <p className='text-gray-600 text-[13px] ml-4'>In today’s times, working from home has become the new normal. In addition to this, if you are an entrepreneur, freelancer or an artist, having an office study table should be of utmost importance to you. A table or a desk is important if you are looking to create a quaint little office space at home. Of course, a makeshift office does work too. But, wouldn’t you want to have a personalised office space that lets you be ultra productive? If your answer to that question is yes, then we would like to tell you more about the wide range of office tables available at our online store. We offer you an assortment of computer tables, work tables, conference tables, and many more, online. All you have to do is browse through our website and take your pick accordingly. Brands, such as Crystal Furnitech, Balaji, Flipkart Perfect Homes, Induscraft, Nilkamal, Urban Ladder, Furinno, etc., have an array of tables and desks for you to choose from. If you are a student, then you need a study table that should be big enough for your books, laptops, and stationeries. If you are an office-goer, then you need a spacious office table to keep your laptop, paperwork and other important files.
Apart from your supporting colleagues and friends at your workplace, your office table is your greatest ally. We spend most of our time at our offices and therefore having a comfortable desk is a must. This would not only give you a sense of purpose but also a dedicated space that is specifically designed for your work. Such dedicated spaces are very helpful, especially when you work on deadlines.

Office desks come in a range of shapes, sizes and designs. Let us take a look at some of the most common types of desks that you can get for your office:</p>
<h1 className='text-1xl text-gray-400 ml-4'> Writing Table</h1>
<p className='text-gray-600 text-[13px] ml-4'>If you are looking for a table that is simple yet elegant, you should try a writing desk. Whether you are crunching numbers, making a sales presentation, or writing a novel, this desk offers you the space to do all your work in a clutterless environment.</p>
<h1 className='text-1xl text-gray-400 ml-4'>Style</h1>
<p className='text-gray-600 text-[13px] ml-4'>Your office desk should represent your persona. Depending on whether you are looking for something that is traditionally styled or is contemporary, wooden desks give a more traditional feel, while desks made of steel and glass sections are more modern in style.

Budget, storage options, and durability are the other factors that you should consider while purchasing an office table. Available from popular brands such as Flipkart Perfect Homes, Nilkamal, Godrej Interio, and more, get your favourite desk at great discounts from Flipkart.</p>
<h1 className='text-1xl text-gray-400 ml-4'>Space</h1>
<p className='text-gray-600 text-[13px] ml-4'>You would need to analyse the space where you would like to set up your desk. Once you have decided on the space where you would like to put up your workstation, the other important point to consider is the style.</p>
<h1 className='text-1xl text-gray-400 ml-4'>Buy Office Tables Online to Create a Comfortable Workspace</h1>
<p className='text-gray-600 text-[13px] ml-4'>Work-from-home, freelancer, entrepreneur, or a creative workspace at home - if these words/phrases are relatable or inspirational to you, then you may consider buying an office table, computer table, or study desk for your home. A beautiful table is the first requirement if you want to create a small working space in your bedroom, study room, or anywhere else. If you are a student, then your study table should be big enough for your books and stationery items; if your work requires a personal computer, then a sturdy computer table is a must, or if your work involves virtual communications and paperwork, then a spacious office table is an ideal option for you. 

You can buy any type or style of tables on online shopping websites to conveniently get them delivered to your home. There are many brands, such as HomeTown, Nilkamal, Lakdi - The Furniture Co., RoyalOak, and Versatile, among others, that sell various home furniture items, including tables, online. You can get any home furnishing items delivered to your home without the hassles of transporting them yourself. On online furniture stores, you can check the product details, along with user reviews and ratings, to make an informed decision. You can also check the different computer table prices, office table prices, and/or cheap study tables online. 

Keep reading to find out more about tables and other home furniture that you can check out and buy online. </p>
<h1 className='text-1xl text-gray-400 ml-4'>Tables with CPU Compartment - For the Tech-savvy</h1>
<p className='text-gray-600 text-[13px] ml-4'>Does your work involve spending hours on a desktop? Then desktop tables are the best choice to go with. These tables come with separate compartments to store the CPU unit, the keyboard, and other parts so that your writing desk space is well organized and would look less cluttered. So whatever your need for the hour maybe, you can buy furniture online in India by taking a glance at the wide variety of work table and study tables that are available on your preferred online shopping site. 
Also, Check For:</p>
<p className='text-blue-400 text-[13px] ml-4 pb-9'>Side Tables, Portable Laptop Tables, Outdoor Tables, Office Study Tables, Nesting Tables, Dressing Tables, Coffee Tables, computer table,modular office furniture, wooden study table, PC Desk, counter table, Executive desk, wardrobe with study table, computer stand, executive table, standing desk, workstation desk , office desk</p>
        </div>
    </div>
    <Footer />
    </div>
  )
}

export default Bedroom
