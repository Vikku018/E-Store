import React from 'react'
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import { CiHeart } from "react-icons/ci";
import sofa1 from '../assets/sofa/sofa1.webp'
import sofa2 from '../assets/sofa/sofa2.webp'
import sofa3 from '../assets/sofa/sofa3.webp'
import sofa4 from '../assets/sofa/sofa4.webp'
import sofa5 from '../assets/sofa/sofa5.webp'
import sofa6 from '../assets/sofa/sofa6.webp'
import sofa7 from '../assets/sofa/sofa7.webp'
import sofa8 from '../assets/sofa/sofa8.webp'
import sofa9 from '../assets/sofa/sofa9.webp'


function Sofaset() {
  return (
    <div className="bg-gray-100 border">
        <Header />
        <Navbar />
      <div className="container mx-auto p-6 pl-30">
        <h1 className="text-3xl font-bold mb-3 ">Sofa </h1>
        <p className='font-bold mb-6 text-gray-600'>India Ka Furniture Studio ReVamp Sofa</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/*  Shirt Cards  */}
            <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={sofa1} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">sofa</h2>
                <p className="text-gray-600">WESTIDO Leatherette 4 Seater Sofa</p>
                <p className="text-gray-400 text-xl2">Finish Color - Brown, DIY(Do-It-Yourself)</p>
               <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹13,108</span><span className="line-through text-gray-500 pr-3">₹21,999</span> 81% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa2} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Sofa</h2>
                <p className="text-gray-600">Homes Sauron Leatherette Manual Recliner  (Finish Color - Tan, DIY(Do-It-Yourself))</p>
                <p className="text-gray-400 text-xl2">Finish Color - Tan, DIY(Do-It-Yourself)</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹10,654</span> <span className="line-through text-gray-500 pr-3">₹35,000</span> 58% off<CiHeart  className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa3} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Walnut Wood</h2>
                <p className="text-gray-600">SPACEWOOD Harmony Engineered Wood Dressing Table</p>
                <p className="text-gray-400 text-xl2">Finish Color - , VERMOUNT, Knock Down</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹12,002</span> <span className="line-through text-gray-500 pr-3">₹32,488</span> 61% off<CiHeart  className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa4} alt="SHOWOFF" className="w-full h-48 object-cover rounded" />
               <h2 className="text-lg font-bold mt-2">sofa</h2>
                <p className="text-gray-600">WESTIDO Leatherette 4 Seater Sofa</p>
                <p className="text-gray-400 text-xl2">Finish Color - Brown, DIY(Do-It-Yourself)</p>
               <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹13,108</span><span className="line-through text-gray-500 pr-3">₹21,999</span> 81% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>



             <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={sofa5} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Bombay Dyeing</h2>
                <p className="text-gray-600">Homes Sauron Leatherette Manual Recliner  (Finish Color - Tan, DIY(Do-It-Yourself))</p>
                <p className="text-gray-400 text-xl2">Finish Color - Tan, DIY(Do-It-Yourself)</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹10,654</span> <span className="line-through text-gray-500 pr-3">35,000</span> 69% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa6} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
               <h2 className="text-lg font-bold mt-2">sofa</h2>
                <p className="text-gray-600">WESTIDO Leatherette 4 Seater Sofa</p>
                <p className="text-gray-400 text-xl2">Finish Color - Brown, DIY(Do-It-Yourself)</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹13,108</span><span className="line-through text-gray-500 pr-3">₹21,999</span> 81% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa7} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Venaom</h2>
                <p className="text-gray-600">CONTINENTAL 6+2 Shelves Portable 88130 PP Collapsible</p>
                <p className="text-gray-400 text-xl2">Finish Color - Brown, DIY(Do-It-Yourself)</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹850</span> <span className="line-through text-gray-500 pr-3">₹4,488</span> 64% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa8} alt="SHOWOFF Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Redwood</h2>
                <p className="text-gray-600">Craftware Craftware Curved Wooden Floating Nightstand,W...</p>
                <p className="text-gray-400 text-xl2">Finish Color - , walnut, Pre-assembled</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,439</span> <span className="line-through text-gray-500 pr-3">₹3,999</span> 64% off <CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>


            
            <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={sofa9} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Kurlon Inspire Mattress</h2>
                <p className="text-gray-600">Bemisall Chandelier Ceiling Lamp</p>
                <p className="text-gray-400 text-xl2">Gold, Clear</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,733</span> <span className="line-through text-gray-500 pr-3">8,999</span> 80% off <CiHeart  className='text-3xl text-black ml-15 hover:color-red-600 focus:fill-red-600 cursor-pointer'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa1} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">TvSet</h2>
                <p className="text-gray-600">DECOR WISHES Analog 61 cm X 23 cm Wall Clock</p>
                <p className="text-gray-400 text-xl2">Gold, Without Glass, Standard</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1,412</span> <span className="line-through text-gray-500 pr-3">₹5,000</span> 71% off<CiHeart  className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa2} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Ceiling Lamp</h2>
                <p className="text-gray-600">Adwait Modern Crystal Chandelier Chandelier Ceiling Lamp</p>
                <p className="text-gray-400 text-xl2">Black, Gold</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹3,353</span> <span className="line-through text-gray-500 pr-3">₹12,999</span> 74% off<CiHeart  className='text-3xl text-black ml-15'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa3} alt="SHOWOFF" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Wall Clock</h2>
                <p className="text-gray-600">R&P ENTERPRISE Analog 65 cm X 35 cm Wall Clock</p>
                <p className="text-gray-400 text-xl2">Black, Red, Without Glass, Standard</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹219</span> <span className="line-through text-gray-500 pr-3">₹2,616</span> 91% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>



             <div className="bg-white shadow-md rounded-lg p-4" >
                <img src={sofa4} alt="Roadster Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Door Curtains</h2>
                <p className="text-gray-600">Ville Style 214 cm (7 ft) Polyester Semi Transparent Door Curtains</p>
                <p className="text-gray-400 text-xl2">Floral, Green</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹396</span> <span className="line-through text-gray-500 pr-3">1,599</span> 65% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center  pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa5} alt="MUFTI Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Jute Door Matc</h2>
                <p className="text-gray-600">Saral Home Jute Door Mat</p>
                <p className="text-gray-400 text-xl2">Multicolor, Medium, Pack of 3</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹599</span><span className="line-through text-gray-500 pr-3">₹899</span> 33% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center  pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa6} alt="VeBNoR Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Curtains</h2>
                <p className="text-gray-600">Ultica Fab 274 cm (9 ft) Polyester Blackout Long Door Curtains</p>
                <p className="text-gray-400 text-xl2">Printed, Aqua</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹1541</span> <span className="line-through text-gray-500 pr-3">₹2,899</span> 46% off<CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center  pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
                <img src={sofa7} alt="SHOWOFF Shirt" className="w-full h-48 object-cover rounded" />
                <h2 className="text-lg font-bold mt-2">Door Mat</h2>
                <p className="text-gray-600">GRISHVA Microfiber Door Mat</p>
                <p className="text-gray-400 text-xl2">Blue, Medium, Pack of 2</p>
                <p className="text-green-600 font-bold flex"> <span className='text-black pr-3'>₹269</span> <span className="line-through text-gray-500 pr-3">₹899</span> 70% off <CiHeart  className='text-3xl text-black ml-20'/></p>
                <p className='text-xl flex justify-between items-center pt-3 text-center'><span className=' border rounded-[20px] w-27 bg-blue-600'>BUY NOW</span> <span className=' border rounded'>Add to Cart</span></p>
            </div>
        </div>

        <div className='mt-10 w-full shadow-md bg-white'>
            <p className='text-blue-400 text-[13px] ml-4 pt-9'>Intex Sofas ,furlay Sofas ,TREVI Sofas ,Diwans & Settees ,ARRA Sofas ,Westido Sofas ,Sofas & Sectionals ,VW Sofas ,Mezire Sofas ,Sofame Sofas ,gnanitha Sofas ,Sofa Sets ,Inflatable Sofas ,KSC Sofas ,Sleepyhead Sofas ,Nilkamal Sofas ,Durian Sofas ,Furniture ,GTC Sofas ,Flipkart Perfect Homes Sofas</p>
            <h1 className='text-1xl text-gray-400 ml-4'>Buy Sofas Online</h1>
            <p className='text-gray-600 text-[13px] ml-4'>If you watch the TV show Friends, then you will be familiar with the character Joey Tribbiani. In one of the episodes of this legendary TV show, he asks “You don't own a TV? What's all your furniture pointed at?” A pretty valid thing to say. It does baffle us. If Joey Tribbiani found out you don’t have sofas at home, he would probably ask “How are you going to watch TV?” TV and sofas are like a combination and the thought of these being separate entities is almost unheard of.
Say, you went to someone’s house for the first time. What is the first thing you’d notice? The furniture in the house? You’ve entered the living room and your eyes linger over the sofas and how tastefully it is done. You might even get a little judgemental or be awed by seeing how tasteful the furniture in that house is. If they don’t own a sofa set, would it not be very uncomfortable to stay in that house for long? You’d have to sit on chairs or the floor with mats. If you like the sofa set, then you’d even ask your friend where he/she got that furniture piece. You can explore your options for a sofa set online in India from popular shopping sites. These sites feature brands, such as HomeTown, Urban Ladder, Nilkamal, Woodness, Godrej Interio, Perfect Homes by Flipkart, Shopper52 and much more.</p>

<h1 className='text-1xl text-gray-400 ml-4'>Why Do You Need a Sofa?</h1>
<p className='text-gray-600 text-[13px] ml-4'>A living room without a sofa set may seem like something is off. It is not just a furniture piece where you sit. You could very well use a chair for that. But sofas do complete the look of a living room. A home sans a dining table might go unnoticed, but everyone notices if you don’t have a sofa set.

If you think your house is too small to accommodate a sofa set, then you can go for a single sofa or a 2 seater sofa set. You can buy a couple of sofas to keep them in front of the TV. The feeling of watching TV on a sofa is something that cannot be substituted by a chair or a bed. Buy an Urban Ladder sofa or a HomeTown sofa for a single person or couple. These brands feature a good collection of single or 2 seater sofa sets that are perfect for a small living room. You can even keep these single seaters in your bedroom.  

For a moderate-sized living room, you can buy a 3 seater Godrej Interio sofa set or Nilkamal sofa set. If you live in a house with a big living room, then you can buy a 5 seater sofa set.
</p>

<h1 className='text-1xl text-gray-400 ml-4'>Where to Buy the Best Sofas From?</h1>
<p className='text-gray-600 text-[13px] ml-4'>Buy the best furniture online in India from popular brands, such as Perfect Homes by Flipkart, Nilkamal, HomeTown, Godrej Interio and much more. Don’t leave your home looking as if it were burgled. Explore your options for furniture from popular shopping sites and make a house feel like home.
</p>


<p className='text-blue-400 text-[13px] ml-4 pb-9'>Sofas | L Shaped Sofas | U Shaped Sofas | Straight Sofas | Modular Sofas | Round Sofas | 3 Seater Sofas | Fabric Sofas | Leather Sofas | Leatherette Sofas</p>
        </div>
    </div>
    <Footer />
    </div>
  )
}

export default Sofaset
