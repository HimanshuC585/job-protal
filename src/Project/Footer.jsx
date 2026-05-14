import React from 'react'
import { RiInstagramLine } from '@remixicon/react';
import { RiTwitterXLine } from '@remixicon/react';
import { RiFacebookFill } from '@remixicon/react';
import { RiWhatsappLine } from '@remixicon/react';
const Footer = () => {
  return (
    <div className='h-70 w-screen bg-linear-to-r from-white to-black flex items-center justify-center relative'>
      <div className='font-serif mb-4 absolute left-8'>
        <span className='text-black font-extrabold text-xl tracking-widest'>FOODIE</span>
        <span className='text-orange-400 font-extrabold text-xl'> V</span>
      </div>  
      {/* <h1 className='text-4xl   text-black font-bold font-serif mb-4 absolute left-8'>FOODIE V</h1> */}
      <div className=' text-white'>
        <div className='ml-5'>
      <h1 className='text-3xl font-extralight font-mono'>ANY DOUBT 🤔</h1>
      <p className='text-md'>Contact us at: 123-456-7890</p>
      <p className='text-md'>Email: info@foodie.com</p>
      <div className='flex gap-5 text-3xl mt-5 '>
       <RiInstagramLine />
       <RiTwitterXLine />
       <RiFacebookFill />
       <RiWhatsappLine />
       </div>
      </div>

      <hr className='my-6'/>  
      <p className='text-sm'>&copy; 2024 Foodie. All rights reserved.</p>

      </div>

      <img src="https://cdn-icons-png.flaticon.com/128/4801/4801005.png" loading="lazy"
        alt="Hamburger icon"
        title="Hamburger icon"
        width="64"
        height="64"
        className='absolute right-20 bottom-11'></img>
        <p className='absolute right-14 bottom-3 text-white italic'>MADE FROM ❤️</p> 



    </div>
  )
}

export default Footer
