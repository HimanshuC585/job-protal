import React from 'react'
import footer from './Footer'
import page1 from './page1';
const Header = () => {
  return (
    <div>
        <div className='flex items-center justify-between p-6 h-28 font-serif bg-linear-to-t from-purple-600 to-blue-200' >
            < p className='text-3xl p-2' > <img src="https://cdn-icons-png.flaticon.com/128/696/696546.png" alt="BloomFi" className=' h-10 w-10 gap-1.5' />BloomFi</p>
            <ul className='flex justify-center gap-7 cursor-pointer  text-2xl font-mono'>
            <li>USDbloom</li>
            <li>Business</li>
            <li>Treasury</li>
            <li>Developers</li>
            <li>Join us</li>
        </ul>

        <div>
            <button className='rounded-md w-30 p-1 italic bg-linear-to-r from-cyan-100 to-cyan-800 cursor-pointer via-cyan-400'>Launch Beta</button>
        </div>
        </div>
    </div>
  )
}

export default Header;
