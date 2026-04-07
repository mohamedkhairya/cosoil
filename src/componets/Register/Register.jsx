import React, { useState } from 'react'

import Post from './../Route Posts/Post';
import { useForm } from 'react-hook-form';
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';



const Register = () => {

const schema = z.object({

    name: z.string()
    .min(3, 'Name must be at least 3 characters')
    .max(30, 'Name must be less than 30 characters'),

    username: z.string().min(3 , 'Username must be at least 3 characters').max(30, 'Username must be less than 30 characters'),

    email:z.email({message:'Invalid email address'}),

   password:z.string()
     .min(8, 'Password must be at least 8 characters')
     .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, 'Password must be at least '),
 
     rePassword:z.string()
    
     .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, 'rePassword must be at least '),
 
    dateOfBirth:z.coerce.date()
    .refine(function(value){
      const currentYear = new Date().getFullYear();
      const userYear = new Date(value).getFullYear();

  if (currentYear - userYear >= 18) {
    return true;
      }

  return false;
    }, 'You must be at least 18 years old'),

    gender: z.enum(['male', 'female'], {
  required_error: "Gender is required"
})

}).refine(function(values){
  if(values.password === values.rePassword){
    return true
  }
  return false
},"Password and Re-Password must be the same")


const navigate = useNavigate()

const [isLoading, setIsLoading] = useState(false);


  const {handleSubmit, register,
    formState:{errors , touchedFields}} =
    useForm({
    defaultValues:{ 
      name:'',
      username:'',
      email:'',
      password:'',
      rePassword:'',
      dateOfBirth:'',
      gender:''
  
    },
    resolver:zodResolver(schema)
  })





  





async function signup (value){
setIsLoading(true)
try{
   const {data}= await axios
 .post('https://route-posts.routemisr.com/users/signup', value)

  // console.log(data);
  toast.success(data.message)
  setIsLoading(false)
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
    <form onSubmit={handleSubmit(signup)} className='register '>

                <div className='my-2.5'>
                    <h1 className='text-3xl font-bold text-gray-700'>Create a new account</h1>
                    <p className='text-gray-500'>It is quick and easy.</p>
                  </div>

                  {/* Full Name */}
                    <div className="relative flex items-center w-full mt-3">
                    <i className="fa-regular fa-user absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                    id='name'
                    type="text"
                    placeholder='Full Name' 
                    {...register('name')}
                    className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900"
                    />
                  </div>

                    {
                    errors.fullName && touchedFields?.fullName && <p className='text-red-500 mb-4'>{errors.fullName.message}</p>
                     }

                   {/* Username */}
                    <div className="relative flex items-center w-full mt-3">
                    <i className="fa-solid fa-at absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      id='username'
                     type="text"
                     placeholder='Username (optional)' 
                      {...register('username')}
                     className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900"
                    />
                  </div>

                    {
                    errors.username && touchedFields?.username && <p className='text-red-500 mb-4'>{errors.username.message}</p>
                     }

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

                  {/* Male & Female */}
                  <div className="relative flex items-center w-full mt-3">
                    <i className="fa-solid fa-venus-mars absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <select id='gender' {...register('gender')} className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  
                  </div>
                     {
                      errors.gender && touchedFields?.gender && <p className='text-red-500 mb-4'>{errors.gender.message}</p>
                     }

                  {/* date */}
                    <div className="relative flex items-center w-full mt-3">
                      <i className="fa-solid fa-calendar absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                      <input
                        id='dateOfBirth'
                        type="date" 
                        placeholder="اختر التاريخ" 
                          {...register('dateOfBirth')}
                        className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900"
                      />
                    </div>

                      {
                    errors.dateOfBirth && touchedFields?.dateOfBirth && <p className='text-red-500 mb-4'>{errors.dateOfBirth.message}</p>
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
                  {/* repassword */}
                
                  <div className="relative flex items-center w-full mt-3">
                    <i className="fa-solid fa-key absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      id='rePassword'
                      type="password"
                      placeholder='Confirm Password'
                      {...register('rePassword')}
                      className="w-full p-3 pl-10 rounded-lg bg-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-900"
                    />

                  </div>
                    {
                    errors.rePassword && touchedFields?.rePassword && <p className='text-red-500 mb-4'>{errors.rePassword.message}</p>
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

export default Register