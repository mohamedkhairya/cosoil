import React, { useState , useContext} from 'react'
import ProfileApi from '../ProfileApi';
import { useQuery } from '@tanstack/react-query';
import { Authcontext } from './../../Authcontext/Authcontextprovider';
import axios from 'axios';

const Profilepost = () => {

     const [activeTab, setActiveTab] = useState("posts");


       const {userData} = useContext(Authcontext)

        const getAllpostsProfileuser = () => {
          return axios.get(
      `https://route-posts.routemisr.com/users/${userData._id}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    )
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile-posts", userData?._id],
    queryFn: getAllpostsProfileuser,
    enabled: !!userData, // 
  });

if (isLoading) return <h2 className="text-center mt-5">Loading...</h2>;

if (isError) return <h2 className="text-center mt-5">Error...</h2>;
  console.log(data, "profiledata");


 


  return (
    <>
    {/* Tabs */}
    <div className="bg-white mt-6 rounded-3xl shadow p-4">

      <div className="flex justify-between items-center p-3 text-gray-600 font-medium">

        <div className="flex gap-5 text-center">

          {/* My Post */}
          <div
            onClick={() => setActiveTab("posts")}
            className={`w-24 h-10 flex items-center justify-center rounded-lg cursor-pointer transition 
            ${activeTab === "posts" 
              ? "bg-blue-500 text-white" 
              : "bg-gray-200 text-gray-800"}`}
          >
            <i className="fa-regular fa-file-lines"></i>
            My post
          </div>

          {/* Saved */}
          <div
            onClick={() => setActiveTab("saved")}
            className={`w-24 h-10 flex items-center justify-center rounded-lg cursor-pointer transition
            ${activeTab === "saved" 
              ? "bg-blue-500 text-white" 
              : "bg-gray-200 text-gray-800"}`}
          >
            <i className="fa-regular fa-bookmark"></i>
            Saved
          </div>

        </div>

        {/* Counter */}
        <div className="font-bold text-lg">
          {activeTab === "posts" ? 0 : 0}
        </div>

      </div>

     

    </div>

    
     {/* Content */}
      <div className="mt-4">

        {activeTab === "posts" && (
          <div>
          
            {data?.data?.data?.posts?.map((postUsers) => (
            <ProfileApi key={postUsers._id} post={postUsers} />
            ))}
          </div>
          
        )}

       

      </div>

      
    </>
  )
}

export default Profilepost