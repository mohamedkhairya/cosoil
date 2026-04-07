import React from 'react'

const Post = () => {
  return (
   <>
   <div className=' p-6'>
     <div className='hedar '>
      <h1 className='text-blue-900 text-5xl font-bold'>Route Posts</h1>
      <p className='text-black text-2xl'>Connect with friends and 
        the world around you on Route Posts.</p>

    </div>
    <div className='box my-5 p-4 rounded-3xl border border-blue-800'>
      <h5 className='text-blue-900 text-lg font-bold'>About Route Academy</h5>
      <h5 className='text-black text-xl font-bold'>Egypt's Leading IT Training Center Since 2012</h5>

      <p className='mt-1 text-gray-600 '>Route Academy is the premier IT training center in Egypt, established in 2012.
         We specialize in delivering high-quality training courses in programming, 
         web development, and application development. We've identified the unique 
         challenges people may face when
         learning new technology and made efforts to provide strategies to overcome them.</p>

         <div className='grid grid-cols-3 gap-3 mt-5'>

          <div className='bg-blue-100 p-2 rounded-lg border border-blue-300'>
            <h1 className='text-blue-900 text-2xl font-bold '>2012</h1>
            <h6 className='text-gray-500 font-bold'>Founded</h6>
          </div>

           <div className='bg-blue-100 p-2 rounded-lg border border-blue-300'>
            <h1 className='text-blue-900 text-2xl font-bold'>40K+</h1>
            <h6 className='text-gray-500 font-bold'>Graduates</h6>
          </div>

           <div className='bg-blue-100 p-2 rounded-lg border border-blue-300'>
            <h1 className='text-blue-900 text-2xl font-bold'>50+</h1>
            <h6 className='text-gray-500 font-bold'>Partner Companies</h6>
          </div>

           <div className='bg-blue-100 p-2 rounded-lg border border-blue-300'>
            <h1 className='text-blue-900 text-2xl font-bold'>5</h1>
            <h6 className='text-gray-500 font-bold'>Branches</h6>
          </div>

           <div className='bg-blue-100 p-2 rounded-lg border border-blue-300'>
            <h1 className='text-blue-900 text-2xl font-bold'>20</h1>
            <h6 className='text-gray-500 font-bold'>Diplomas Available</h6>
          </div>

         </div>

    </div>
   </div>
   </>
  )
}

export default Post