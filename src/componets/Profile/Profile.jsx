import React, { useContext } from 'react'
import Profilepost from './Profilepost/Profilepost';
import { Authcontext } from '../Authcontext/Authcontextprovider';


const Profile = ({post}) => {


        const {userData} = useContext(Authcontext)
 

  
  return (
    <>




<div className="min-h-screen bg-gray-100">

  {/* Cover */}
  <div className="relative h-72 md:h-96 w-full">
    <img
      src="https://images.unsplash.com/photo-1499336315816-097655dcfbda"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/40"></div>
  </div>

  {/* Profile Card */}
  <div className="max-w-[95%]  mx-auto px-4">

    <div className="relative bg-white rounded-3xl shadow-xl -mt-20 p-6">

      {/* Profile Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">

        {/* Left */}
        <div className="flex items-center gap-4">

          {/* Profile Image */}
          <img
            src={userData?.photo}
              alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover -mt-20"
          />

          {/* Name */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {userData?.name}
            </h2>
            <p className="text-gray-500">
              @{userData?.username}
            </p>
            <p className="text-blue-700 text-sm  bg-blue-100  p-1.5 rounded-2xl font-bold">
              <i className="fa-solid fa-user-group"></i> Route Posts member
            </p>
          </div>

        </div>

        {/* Buttons */}
            <div className="flex gap-5 mt-4 md:mt-0">

            <div className='text-center w-40 h-20 pt-2 bg-gray-100 rounded-2xl'>
              <p className="text-[20px] sm:text-[25px] font-bold text-gray-800">Followers</p>
              <p className="text-black font-bold text-2xl">{userData?.followersCount}</p>
            </div>

            <div className='text-center w-40 h-20 pt-2 bg-gray-100 rounded-2xl'>
              <p className="text-[20px] sm:text-[25px] font-bold text-gray-800">Following</p>
              <p className="text-black font-bold text-2xl ">{userData?.followingCount}</p>
            </div>

            <div className='text-center w-40 h-20 pt-2 bg-gray-100 rounded-2xl'>
              <p className="text-[20px] sm:text-[25px] font-bold text-gray-800">Bookmarks</p>
              <p className="text-black font-bold text-2xl">{userData?.bookmarksCount}</p>
            </div>

        </div> 
      </div>
      

      {/* Stats */}
<div className="grid grid-cols-1 md:grid-cols-10 gap-5 mt-6 border-t pt-6">

  {/* About */}
  <div className="md:col-span-7 bg-gray-200 p-3 rounded-2xl">
    <h1 className="text-[15px] sm:text-[20px] font-bold text-gray-800">
      About
    </h1>

    <div className="flex items-center gap-2 mt-2">
      <i className="fa-solid fa-envelope"></i>
      <h3 className="text-sm sm:text-base">
        {userData?.email}
      </h3>
    </div>

    <div className="flex items-center gap-2 mt-2">
      <i className="fa-solid fa-user-group"></i>
      <h3 className="text-sm sm:text-base">
        Active on Route Posts
      </h3>
    </div>
  </div>

  {/* Stats */}
  <div className="md:col-span-3">

    <div className="p-3 bg-gray-200 rounded-2xl flex justify-between items-center">
      <h1 className="font-semibold">My post</h1>
      <h1 className="font-bold">{post?.length || 0}</h1>
    </div>

    <div className="mt-5 p-3 bg-gray-200 rounded-2xl flex justify-between items-center">
      <h1 className="font-semibold">Saved posts</h1>
      <h1 className="font-bold">{userData?.bookmarksCount}</h1>
    </div>

  </div>

</div>

    </div>

    {/* Tabs */}

    <div>
      <Profilepost/>   
    </div>

  </div>

</div>
    </>
  )
}

export default Profile