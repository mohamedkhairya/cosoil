import React, { useState } from 'react'
import Post from './../Route Posts/Post';
import Register from '../Register/Register';
import Max from '../max/max';


const Login = () => {






  

  const [isLogin, setIsLogin] = useState(true);







  return (





  <>
  <div className='bg-gray-200 min-h-screen '>
     <div className='container mx-auto  '>
      <div className='topbox flex justify-between items-center '>

        <div className='leftbox w-1/2'>



        <Post />

      
        </div>

        <div className='rightbox w-1/2 p-16 '>

          <div className='FormContainer w-full rounded-3xl bg-white p-5'> 
             <div className='minbox'>

              <div className='box flex gap-1 p-3 rounded-2xl bg-gray-200'>
                <button
                 className={` w-full font-bold text-xl  px-4 py-2 rounded-lg ${isLogin ? 'bg-white shadow shadow-gray-700 text-blue-900' : ""}`} onClick={() => setIsLogin(true)}>
                  Login
                </button>

                <button
                 className={` w-full font-bold text-xl  px-4 py-2 rounded-lg ${!isLogin ? 'bg-white shadow shadow-gray-700 text-blue-900 ' : ""}`} onClick={() => setIsLogin(false)}>
                  Register
                </button>
              </div>



              {isLogin ? <>
              {/* login */}

                <Max/>
                  
                  
              </>: <>


                {/* register */}

                 <Register/>


              </>}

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
