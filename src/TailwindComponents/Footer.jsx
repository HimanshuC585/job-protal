import React from 'react'

const Footer = () => {
  return (
    <div className='bg-fuchsia-200 h-screen w-screen relative'>
      <div className='pl-3'>
        <p className='text-0.5'>USD bloom in Action</p>
        <h1 className='text-7xl pb-2'>USE CASES</h1>      
        <p className='max-w-2/7'>USD bloom is a stablecoin that is designed to maintain a stable value relative to the US dollar. It can be used Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur dicta earum amet adipisci error eum nobis a veniam odit, hic delectus quibusdam officia sint culpa atque deserunt possimus mollitia doloribus.</p>
      </div>

      <div className='h-159 w-148 bg-linear-to-r from-cyan-50 to-emerald-800  absolute top-3 right-10  rounded-xl ' >
        <div className='pl-2 '>
            <h1 className='font-bold  text-3xl'>Business</h1>
            <p className='max-w-10/12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur delectus quibusdam commodi facere ullam, et fuga vero,
              fugit deleniti quae doloremque consectetur quas ducimus tempore velit ab amet quod sequi! Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium 
              iste asperiores sapiente eum! Ducimus odio obcaecati, modi sed praesentium iusto? Esse animi nihil dicta reiciendis aliquid minus! Sint, eius porro.</p>
            <button className=' bg-black text-blue-500 hover:bg-gray-200 font-bold py-2 px-4 rounded mt-4 cursor-pointer'>
              → Learn More
            </button>
        </div> 
        <img src='https://images.pexels.com/photos/14547046/pexels-photo-14547046.jpeg'  alt="picture"className='h-90 w-140  pl-8 pt-10 rounded-xl'/>
      </div>
    
    </div>
   
  )
}
export default Footer;
