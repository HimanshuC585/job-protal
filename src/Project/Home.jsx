import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='h-screen w-screen relative'>
      <img className="w-full h-full object-cover "  src="https://images.pexels.com/photos/14537684/pexels-photo-14537684.jpeg" alt="Foodie" />
        
        <div className=' absolute  bottom-55 left-40 h-50 w-90 backdrop-blur-xs   shadow-xl/55  rounded-3xl    gap-5 '>
            <p>
                <h1 className='text-2xl text-white italic text-linear-to-r from-cyan-400 to-amber-500 font-mono ml-3.5  mt-7'>Order Now for Delicious lecious Food  </h1>
                <button className=' w-30 cursor-pointer bg-cyan-400 text-white rounded-full p-1 hover:bg-amber-700 ml-4 text-lg mt-14 '>
                  <Link to="/order" className='text-white '> Order Now !</Link>
                </button>
            </p>
        </div>

         <div className='absolute right-60  bottom-55 h-50 w-90 backdrop-blur-xs   shadow-xl/80  rounded-3xl  gap-5 '>
            <p>
                <h1 className='text-2xl text-black italic  font-mono ml-3.5  mt-9 max-w-2xs'>You Order & We Help Others </h1>
                <button className=' w-30 cursor-pointer bg-cyan-400 text-white rounded-full p-1 hover:bg-amber-700 ml-4 text-lg mt-12 '> 
                  <Link to="/readmorebtn" className='text-white '> Read More !</Link>
                </button>
            </p>
        </div>
       
        
    </div>
  )
}

export default Home;
