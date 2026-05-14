import React from 'react'
import { useNavigate } from 'react-router-dom';
const Order = () => {
  const navigate = useNavigate()
  return (
  
    <div className=' h-60 w- screen flex items-center justify-center bg-black text-white'>
       <h1>FOOD MENU SOON....... </h1>
   
      <button className='bg-cyan-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-cyan-300 transition ml-2.5'
        onClick={() => navigate('/')}
      >
          ← Go Back
        </button>
      </div>
  )
}

export default Order

