import React from "react"

import {Link} from "react-router-dom"
const Header = () => {
  return (

     <header className='  bg-white h-20 w-screen flex text-black  font-serif'>
   
   
      <h1 className=" text-4xl  ml-3.5 mt-4">My App</h1>
    <ul className="flex gap-7  ml-110  mt-4  text-2xl font-extralight " >
    <li>
        <Link to="/home">Home</Link>
    </li>
    <li>
        <Link to="/about">About</Link>
    </li>
    <li>
        <Link to="/contact">Contact</Link>
    </li>
    <li>
        <Link to="/services">Services</Link>
    </li>
    </ul>
    
    <button className=" bg-red-800 text-white h-8 w-18 hover:bg-emerald-800  hover:font-extrabold hover:text-black  cursor-pointer  ml-120 mt-4 rounded-3xl">Login</button>
    </header>
    )
}
export default Header;
