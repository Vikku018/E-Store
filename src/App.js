// import logo from './logo.svg';
import './App.css';
import Cerousel from './components/Cerousel';
import img1 from './assets/images/img1.jpg'
import img2 from './assets/images/img2.jpg'
import img3 from './assets/images/img3.jpg'
import img4 from './assets/images/img4.jpg'
import img5 from './assets/images/img5.jpg'
import Header from './components/Header';
import Navbar from './components/Navbar';

import Services from './components/Services';
import Category from './components/Category';
import Footer from './components/Footer';
import { useEffect, useState } from 'react';

function App() {
  const [isLoading, setLoading] = useState(true);

  useEffect(()=>{
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

  return () => clearTimeout(timer);
},[]);


  let slides = [
   img5, img1, img2, img3, img4
  ]
  return(
    <>
    {isLoading ?(
    <div className=' flex justify-center items-center '>
      <span className='h-150 flex justify-center items-center text-3xl'>Loading...</span>
      <img src='https://play-lh.googleusercontent.com/ABaUpYn873Ta26NgJk1ulYyCka31zg9FA7y34YTlbTPVDKaHruN8Rp_R0VOOc9ue9Q' className='size-20'/>
    </div>
  ):(
    <div className='w-full m-auto h-[600px]'>
      
      <Header />
      <Navbar />
      <Cerousel slides={slides} />
      <Services />
      <Category/>
      <Footer />
      
    </div>
  )}
  </>
  );
}

export default App;
