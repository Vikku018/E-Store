import React from 'react'
import diningset1 from '../assets/diningset/diningset1.webp'
import diningset2 from '../assets/diningset/diningset2.webp'
import diningset3 from '../assets/diningset/diningset3.webp'
import diningset4 from '../assets/diningset/diningset4.webp'
import diningset5 from '../assets/diningset/diningset5.webp'
import diningset6 from '../assets/diningset/diningset6.webp'
import diningset7 from '../assets/diningset/diningset7.webp'
import diningset8 from '../assets/diningset/diningset8.webp'
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';

function Dining() {
  return (
    <div class="bg-gray-100 p-6">
        <Header />
        <Navbar />
    <div class="max-w-6xl mx-auto">
        <h1 class="text-2xl font-bold text-center mb-6">Dining Tables on Sale</h1>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/*  Table 1 */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset1} alt="Black Foldable Table" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">EuroQon Space Saver Foldable Table</h2>
                <p class="text-gray-600">Color: Black | Pre-assembled</p>
                <div class="flex items-center mt-2">
                    <span class="text-black font-bold text-lg">₹1,330</span>
                    <span class="text-gray-500 line-through ml-2">₹4,999</span>
                    <span class="text-green-500 ml-2">73% off</span>
                </div>
                
                <p class="text-gray-600 mt-2">Free delivery</p>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
            {/*  Table 2 */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset2} alt="Brown Plastic Table" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">EuroQon Plastic 10 Seater Table</h2>
                <p class="text-gray-600">Color: Brown | Pre-assembled</p>
                <div class="flex items-center mt-2">
                    <span class="text-black font-bold text-lg">₹1,407</span>
                    <span class="text-gray-500 line-through ml-2">₹3,899</span>
                    <span class="text-green-500 ml-2">64% off</span>
                </div>
                
               <p class="text-gray-600 mt-2">Free delivery</p>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
            {/*  Table 3 */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset3} alt="Yellow Foldable Table" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">EuroQon Space Saver Foldable Table</h2>
                <p class="text-gray-600">Color: Yellow | Pre-assembled</p>
                <div class="flex items-center mt-2">
                    <span class="text-black font-bold text-lg">₹1,234</span>
                    <span class="text-gray-500 line-through ml-2">₹4,999</span>
                    <span class="text-green-500 ml-2">75% off</span>
                </div>
                
                <p class="text-gray-600 mt-2">Free delivery</p>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
            {/*  Table 4 */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset4} alt="Ivory Foldable Table" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">EuroQon Space Saver Foldable Table</h2>
                <p class="text-gray-600">Color: Ivory | Pre-assembled</p>
                <div class="flex items-center mt-2">
                    <span class="text-black font-bold text-lg">₹1,196</span>
                    <span class="text-gray-500 line-through ml-2">₹4,999</span>
                    <span class="text-green-500 ml-2">76% off</span>
                </div>
                
                <p class="text-gray-600 mt-2">Free delivery</p>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>



            {/* <!-- Product 1 --> */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset5} alt="Flipkart Perfect Homes Capri Dining Chair" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">Capri Solid Wood 6 Seater Chair</h2>
                <p class="text-gray-600">Wooden Walnut | Knock Down</p>
                <div class="flex items-center mt-2">
                    <span class="text-green-600 font-bold text-lg">₹12,899</span>
                    <span class="text-gray-500 line-through ml-2">₹32,999</span>
                    <span class="text-green-600 ml-2">60% off</span>
                </div>
              
                <span class="text-gray-600 py-2">Free Delivery</span>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
            {/* <!-- Product 2 --> */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset6} alt="Flipkart Perfect Homes Solid Wood Dining Set" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">Solid Wood 4 Seater Dining Set</h2>
                <p class="text-gray-600">Natural | DIY Assembly</p>
                <div class="flex items-center mt-2">
                    <span class="text-green-600 font-bold text-lg">₹14,939</span>
                    <span class="text-gray-500 line-through ml-2">₹29,999</span>
                    <span class="text-green-600 ml-2">50% off</span>
                </div>
                <span class="text-gray-600 py-2">Free Delivery</span>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
            {/* <!-- Product 3 --> */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset7} alt="Wow Craft Foldable Dining Table" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">Wow Craft Foldable Dining Table</h2>
                <p class="text-gray-600">Brown | Pre-assembled</p>
                <div class="flex items-center mt-2">
                    <span class="text-green-600 font-bold text-lg">₹2,101</span>
                    <span class="text-gray-500 line-through ml-2">₹3,999</span>
                    <span class="text-green-600 ml-2">47% off</span>
                </div>
                
                <span class="text-gray-600  py-2">Free Delivery</span>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
            {/* <!-- Product 4 --> */}
            <div class="bg-white p-4 shadow-lg rounded-lg">
                <img src={diningset8} alt="AAMROSE Plastic Dining Table" class="w-full h-40 object-cover rounded-md" />
                <h2 class="text-lg font-bold mt-2">AAMROSE Plastic 4 Seater Table</h2>
                <p class="text-gray-600">Brown | DIY Assembly</p>
                <div class="flex items-center mt-2">
                    <span class="text-green-600 font-bold text-lg">₹2,501</span>
                    <span class="text-gray-500 line-through ml-2">₹2,999</span>
                    <span class="text-green-600 ml-2">16% off</span>
                </div>
                <span class="text-gray-600 py-2">Free Delivery</span>
                <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
            </div>
        </div>

         <div class="container mx-auto p-6 shadow-md mt-10">
        <nav class="mb-4 text-xl2">
            <a href="#" class="text-blue-500">Furniture</a> ,
            <a href="#" class="text-blue-500">Dining Sets</a> ,
            <a href="#" class="text-blue-500">Dining Tables</a>
        </nav>
        
        <section class="mb-8">
            <h1 class="text-2xl text-gray-400 font-bold mb-4">Dining Sets—Explore Your Options</h1>
            <p class="mb-4 text-gray-600 text-[13px]">Upgrade your dining space with stylish and functional dining sets. Whether you prefer the charm of a traditional wooden dining set or the sleek elegance of a marble dining table, there’s something for every taste. Find options like foldable dining tables, spacious 6-seater sets, and compact designs perfect for smaller spaces.</p>
        </section>
        
        <section class="mb-8">
            <h2 class="text-xl text-gray-400 font-bold mb-4">Dining Table & Chair—Stylish Options for Every Taste</h2>
            <p class="mb-4 text-gray-600 text-[13px]">Enhance your dining experience with thoughtfully designed furniture pieces. Choose from plastic dining tables, modern wooden designs, or luxurious marble dining sets. Comfortable and stylish chairs complete the look, ensuring a welcoming space for meals and gatherings.</p>
        </section>

        <section class="mb-8">
            <h2 class="text-xl text-gray-400 font-bold mb-4">Explore Traditional and Modern Dining Sets Online</h2>
            <p class="mb-4 text-gray-600 text-[13px]">Discover a vast range of dining table sets from popular brands like Maharaja, Deuba, Kendalwood, Taskwood, and Worldwood. Whether you're drawn to minimalistic styles or prefer classic craftsmanship, find the perfect set to complement your home decor.</p>
        </section>
    </div>
    </div>

    
    <Footer />
</div>
  )
}

export default Dining
