import React from 'react'
import gymset1 from '../assets/gymset/gymset1.webp'
import gymset2 from '../assets/gymset/gymset2.webp'
import gymset3 from '../assets/gymset/gymset3.webp'
import gymset4 from '../assets/gymset/gymset4.webp'
import gymset5 from '../assets/gymset/gymset5.webp'
import gymset6 from '../assets/gymset/gymset6.webp'
import gymset7 from '../assets/gymset/gymset7.webp'
import gymset8 from '../assets/gymset/gymset8.webp'
import Header from './Header'
import Navbar from './Navbar'
import Footer from './Footer'

function Gym() {
  return (
    
    <div>
        <Header />
        <Navbar />
    <div class="bg-gray-100 p-6">
        <h1 className='text-3xl py-4'>GYM SET</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
       
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset1} alt="WILORA 3 In 1 Convertible Dumbbells & Barbell Home Gym" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">WILORA 3 In 1 Convertible Dumbbells & Barbell Home Gym</h2>
            <p class="text-green-600 font-bold">₹492 <span class="line-through text-gray-500">₹1,599</span> 69% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>
        
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset2} alt="WILORA 20 kg PVC Home Gym Set with dumbbell rods, barbell" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">WILORA 20 kg PVC Home Gym Set with dumbbell rods, barbell</h2>
            <p class="text-green-600 font-bold">₹984 <span class="line-through text-gray-500">₹2,599</span> 62% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>
        
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset3} alt="DreamFit 30 kg 30 kg Home with 3ft Straight, 3ft Curl" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">DreamFit 30 kg 30 kg Home with 3ft Straight, 3ft Curl</h2>
            <p class="text-green-600 font-bold">₹1,539 <span class="line-through text-gray-500">₹7,699</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>
       
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset4} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD</h2>
            <p class="text-green-600 font-bold">₹1,779 <span class="line-through text-gray-500">₹8,999</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

         <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset5} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset6} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset7} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset8} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>


        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset1} alt="WILORA 3 In 1 Convertible Dumbbells & Barbell Home Gym" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">WILORA 3 In 1 Convertible Dumbbells & Barbell Home Gym</h2>
            <p class="text-green-600 font-bold">₹492 <span class="line-through text-gray-500">₹1,599</span> 69% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>
        
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset2} alt="WILORA 20 kg PVC Home Gym Set with dumbbell rods, barbell" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">WILORA 20 kg PVC Home Gym Set with dumbbell rods, barbell</h2>
            <p class="text-green-600 font-bold">₹984 <span class="line-through text-gray-500">₹2,599</span> 62% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>
        
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset3} alt="DreamFit 30 kg 30 kg Home with 3ft Straight, 3ft Curl" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">DreamFit 30 kg 30 kg Home with 3ft Straight, 3ft Curl</h2>
            <p class="text-green-600 font-bold">₹1,539 <span class="line-through text-gray-500">₹7,699</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>
       
        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset4} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD</h2>
            <p class="text-green-600 font-bold">₹1,779 <span class="line-through text-gray-500">₹8,999</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

         <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset5} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset6} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset7} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
            <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full">Buy Now</button>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
            <img src={gymset8} alt="STARX 40 kg PVC GYM KIT WITH 3FT CURL, 3FT STRAIGHT ROD" class="w-full h-48 object-cover rounded-t-lg" />
            <h2 class="text-lg font-semibold mt-4">Rocket Sales BodyBuilding (Black) Gym Bag, (Green), Spider Shaker (Red) And Skipping Rope (Black)</h2>
            <p class="text-green-600 font-bold">₹610 <span class="line-through text-gray-500">₹1,599</span> 80% off</p>
            <p class="text-gray-500">Free delivery</p>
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

export default Gym
