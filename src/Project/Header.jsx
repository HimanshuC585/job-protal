import React from 'react'
import { Link } from 'react-router-dom';


const Header = () => {
 
  return (
    <div className='h-screen w-screen bg-gray-300 flex items-center justify-center'>

       <div className='fixed top-4 left-4 z-50 flex items-center gap-2 cursor-pointer'>
      <div className='bg-orange-500 rounded-full w-10 h-10 flex items-center justify-center text-2xl '>
        
        🍕
      </div>

      <div className='leading-tight'>
        <span className='text-white font-extrabold text-xl tracking-widest'>FOODIE</span>
        <span className='text-orange-400 font-extrabold text-xl'> V</span>
      </div>
       
    </div>
   
    <video className='w-full h-full object-cover relative ' autoPlay loop muted >
      <source src="https://www.pexels.com/download/video/3296469/" type="video/mp4" />
    </video>    
    
     
      <Link to="/login"  className='absolute right-5 top-5 text-2xl text-amber-50 hover:text-amber-700   italic cursor-pointer' 
        >login</Link>
     
        <h1 className='text-white absolute  top-70 left-140 font-extrabold text-7xl tracking-widest'>FOODIE</h1>
        <h1 className='text-orange-400 absolute top-70 right-145 font-extrabold text-7xl'> V</h1>
      
    <p className='absolute top-100 text-4xl text-white font-extrabold font-mono'>Welcome to our food delivery app!</p>
    <p className='absolute top-110 text-4xl text-white font-extrabold font-mono'>Enjoy the best food at your doorstep!</p>
    </div>
  )
}

export default Header;
