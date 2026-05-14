import React from 'react'
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const navigate = useNavigate();
  return (
    <div className='h-min w-screen bg-gray-800 flex items-center justify-center'>
      <form  className='bg-white text-black  p-8 rounded-lg shadow-md  italic'>
        
        <label htmlFor="username"  className='font-medium'>Username: </label>
        <input type="text" id="username" name="username" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md' required />
        <br /> <br />
        <label htmlFor="password" className='font-medium'>Password: </label>
        <input type="password" id="password" name="password" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md' required />
        <br />
        <button type="submit" className= ' cursor-pointer bg-amber-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-amber-400 transition mt-4 ml-12'>
          Login
        </button>
        <button 
          onClick={() => navigate('/')}
          className='bg-cyan-400 text-black px-4 py-2 rounded-full font-semibold hover:bg-cyan-300 transition ml-2.5 cursor-pointer'
        >
          ← Go Back
        </button>
        
      </form>
    </div>
  )
}

export default Login
