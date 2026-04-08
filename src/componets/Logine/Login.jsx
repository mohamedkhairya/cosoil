import React, { useState } from 'react'
import Post from './../Route Posts/Post';
import Register from '../Register/Register';
import Max from '../max/max';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <div className='bg-gray-200 min-h-screen py-5'>
        <div className='container mx-auto px-4'>
          <div className='topbox flex flex-col lg:flex-row justify-between items-center gap-8'>

            <div className='leftbox w-full lg:w-1/2'>
              <Post />
            </div>

            <div className='rightbox w-full lg:w-1/2 p-4 md:p-8 lg:p-16'>
              <div className='FormContainer w-full rounded-3xl bg-white p-5 shadow-lg'> 
                <div className='minbox'>
                  <div className='box flex gap-1 p-3 rounded-2xl bg-gray-200'>
                    <button
                      className={`w-full font-bold text-lg md:text-xl px-4 py-2 rounded-lg transition-all ${isLogin ? 'bg-white shadow shadow-gray-700 text-blue-900' : "text-gray-500"}`} 
                      onClick={() => setIsLogin(true)}
                    >
                      Login
                    </button>

                    <button
                      className={`w-full font-bold text-lg md:text-xl px-4 py-2 rounded-lg transition-all ${!isLogin ? 'bg-white shadow shadow-gray-700 text-blue-900' : "text-gray-500"}`} 
                      onClick={() => setIsLogin(false)}
                    >
                      Register
                    </button>
                  </div>

                  <div className='mt-5'>
                    {isLogin ? <Max/> : <Register/>}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Login