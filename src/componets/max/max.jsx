import React, { useContext, useState } from 'react'

import { useForm } from 'react-hook-form';
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Authcontext } from '../Authcontext/Authcontextprovider';



const Max = () => {

const {saveToken}= useContext(Authcontext);

const schema = z.object({

 
   
    email:z.email({message:'Invalid email address'}),

   password:z.string()
     .min(8, 'Password must be at least 8 characters')
     .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, 'Password must be at least '),

})


const navigate = useNavigate()

const [isLoading, setIsLoading] = useState(false);


  const {handleSubmit, register,

    formState:{errors , touchedFields}} =
    useForm({
    defaultValues:{ 
      email:'',
      password:'',
    },
    resolver:zodResolver(schema)
  })

async function signin (value){
  
setIsLoading(true)
try{
   const {data}= await axios.post('https://route-posts.routemisr.com/users/signin', value)

  console.log(data);
  toast.success(data.message)
  setIsLoading(false)
 
  saveToken(data.data.token)
  localStorage.setItem('token' , data.data.token) ;
   navigate('/home')
}catch(error){
  
  const message = error.response?.data?.error;

  if(message?.includes("Username")) {
    toast.error("This username is already taken");
  } else if(message?.includes("Email")) {
    toast.error("This email is already registered");
  } else {
    toast.error("Registration failed");
  }
  setIsLoading(false);
}
 
}

  return (
    
  <>
    <form onSubmit={handleSubmit(signin)} className='register '>

                <div className='my-2.5'>
                    <h1 className='text-3xl font-bold text-gray-700'>Create a new account</h1>
                    <p className='text-gray-500'>It is quick and easy.</p>
                  </div>

                 

              

                    {/* Email */}
                  <div className="relative flex items-center w-full mt-3">
                    <i className="fa-solid fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      id='email'
                      type="email"
                      placeholder="Email"
                      {...register('email')}
                      className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900"
                    />
                  </div>

                  {
                    errors.email && touchedFields?.email && <p className='text-red-500 mb-4'>{errors.email.message}</p>
                  }

               

               

                    {/* password */}
                  <div className="relative flex items-center w-full mt-3">
                    <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      id='password'
                      type="password"
                      placeholder="Password"
                        {...register('password')}
                      className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900"
                    />

                  </div>

                    {
                    errors.password && touchedFields?.password && <p className='text-red-500 mb-4'>{errors.password.message}</p>
                     }
                

                  {/* Create New Account */}
                    <button
                    className='w-full mt-3 p-3 rounded-lg bg-blue-900 text-white font-bold hover:bg-blue-700'>
                   {isLoading ? <i className="fas fa-spinner fa-spin text-white"></i> : 'Create New Account'}
                    </button>
                    
              </form>
  
  
  
  </>
  )
}

export default Max