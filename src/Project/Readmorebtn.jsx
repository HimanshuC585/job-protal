import React from 'react'
import { useNavigate } from 'react-router-dom'

const Readmorebtn = () => {
  const navigate = useNavigate();

  return (
    <div className='min-h-screen w-screen bg-amber-600 text-white italic'>
      
      
      <div className='bg-amber-900 py-6 px-10 flex items-center justify-between'>
        <h1 className='text-3xl font-bold'>You Order & We Help Others</h1>
        <button 
          onClick={() => navigate('/')}
          className='bg-cyan-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-cyan-300 transition cursor-pointer'
        >
          ← Go Back
        </button>
      </div>

     
      <div className='max-w-4xl mx-auto px-10 py-12'>

       
        <div className='bg-amber-800 rounded-2xl p-8 mb-8'>
          <h2 className='text-2xl font-bold mb-4'>🍽️ Our Mission</h2>
          <p className='text-lg leading-relaxed'>
            Every time you place an order with us, a portion of the proceeds 
            goes directly to feeding those in need. We partner with local 
            shelters and food banks to make a real difference in our community.
          </p>
        </div>

        
        <div className='bg-amber-800 rounded-2xl p-8 mb-8'>
          <h2 className='text-2xl font-bold mb-6'>⚙️ How It Works</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            
            <div className='bg-amber-700 rounded-xl p-6 text-center'>
              <div className='text-5xl mb-3'>🛒</div>
              <h3 className='text-xl font-semibold mb-2'>Step 1</h3>
              <p>You place your delicious food order</p>
            </div>

            <div className='bg-amber-700 rounded-xl p-6 text-center'>
              <div className='text-5xl mb-3'>👨‍🍳</div>
              <h3 className='text-xl font-semibold mb-2'>Step 2</h3>
              <p>We prepare your meal with fresh ingredients</p>
            </div>

            <div className='bg-amber-700 rounded-xl p-6 text-center'>
              <div className='text-5xl mb-3'>❤️</div>
              <h3 className='text-xl font-semibold mb-2'>Step 3</h3>
              <p>A portion of profit goes to local shelters</p>
            </div>

          </div>
        </div>

        
        <div className='grid grid-cols-3 gap-6 mb-8'>
          <div className='bg-cyan-500 text-black rounded-2xl p-6 text-center'>
            <h3 className='text-4xl font-bold'>5000+</h3>
            <p className='text-lg font-medium mt-2'>Meals Donated</p>
          </div>
          <div className='bg-cyan-500 text-black rounded-2xl p-6 text-center'>
            <h3 className='text-4xl font-bold'>20+</h3>
            <p className='text-lg font-medium mt-2'>Shelters Helped</p>
          </div>
          <div className='bg-cyan-500 text-black rounded-2xl p-6 text-center'>
            <h3 className='text-4xl font-bold'>10%</h3>
            <p className='text-lg font-medium mt-2'>Profit Donated</p>
          </div>
        </div>

        
        <div className='text-center'>
          <button 
            onClick={() => navigate('/')}
            className='bg-cyan-400 text-black text-xl px-12 py-4 rounded-full font-bold hover:bg-cyan-300 transition cursor-pointer'
          >
            Order Now & Make a Difference !
          </button>
        </div>

      </div>
    </div>
  )
}

export default Readmorebtn;