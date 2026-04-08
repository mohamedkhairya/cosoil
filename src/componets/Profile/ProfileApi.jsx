import React, {useContext, useRef , useState} from 'react'
import { Authcontext } from '../Authcontext/Authcontextprovider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axios from 'axios';




const ProfileApi = ({ post}) => {

    const menuRef = useRef();
      const [openMenu, setOpenMenu] = useState(false); 
    
  
          const { userData } = useContext(Authcontext);
    
   const currentUserId = userData?._id; 
  const postOwnerId = post?.user?._id || post?.user;
 
     function deletMyposts(){
   return  axios.delete(`https://route-posts.routemisr.com/posts/${post?.id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      }

      const Query = useQueryClient (); 

      const {isPending, mutate } = useMutation({
        mutationFn: deletMyposts,
        onSuccess: () =>{
            toast.success("Post deleted successfully!");
            Query.invalidateQueries({queryKey : ['profile-posts']})
        }, 
        onError: () => {
            toast.error("Failed to delete post. Please try again.");
        }, 
        onSettled: () => {

        },


      }); 

  return (
    <>
    
     
        
        <div className="bg-white p-5 my-7 rounded-3xl shadow-md shadow-blue-950/50">

               <div className="flex items-center justify-between">  
          <div className="flex items-center mb-3">
            <img
              className="w-12 h-12 rounded-full"
             src={post?.user?.photo}
              alt="profile"
            />
            <div className="ml-3">
              <h1 className="text-sm font-semibold">{post?.user?.name}</h1>
              <span className="text-xs text-gray-500">{post?.createdAt}</span>
            </div>
          </div>

        {/* Dropdown Menu for ⋯ */}
        {currentUserId === postOwnerId && (
         <div className="relative" ref={menuRef}>
          <div
            onClick={() => setOpenMenu(!openMenu)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 cursor-pointer transition duration-200"
          >
            <i className="fa-solid fa-ellipsis text-gray-700 text-xl"></i>
          </div>
          {openMenu && (
            <div className="absolute right-0 p-2 mt-2 w-36 bg-white rounded-xl shadow-lg border animate-fadeIn z-50">
              <button className="w-full text-left px-4 py-2 cursor-pointer rounded-2xl hover:bg-gray-100 text-sm flex items-center gap-2" onClick={() => { console.log("Update clicked for post:", post?.id); setOpenMenu(false); }}>
                ✏️ Update
              </button>
              <button 
              onClick={() => { mutate(); }}
              className="w-full text-left px-4 py-2 rounded-2xl cursor-pointer hover:bg-red-100 text-red-600 text-sm flex items-center gap-2">
                

                  {isPending ? (
                        <i className="fa-solid fa-spinner fa-spin"></i>
                      ) : (
                        <i className="fa-solid fa-trash"></i>
                      )}
                      {isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          )}
        </div>
        )}
       
      </div>
        
          <p className="mb-3">{post?.body}</p>


          <div className="w-full h-px bg-gray-300 my-3"></div>

          <img src={post?.image} alt="post" className="w-full rounded-2xl mb-3" />
            
          {/* ===== عرض الأعداد ===== */}
          <div className="flex justify-between items-center gap-6 text-gray-700 font-medium mb-3">

          <div
                
                className='flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg transition-all duration-20'
              >
          <i className="text-lg transition-all duration-200fa-solid fa-thumbs-up text-blue-600 scale-110fa-regular fa-thumbs-up"></i>

                {/* 👇 العدد جنب الزرار */}
                <span className="font-medium">23</span>

                <span className="font-medium">Like</span>
          </div>
            
            <div className="flex items-center gap-5">
              <span> Shares</span>
              <span> Comments</span>
            <a href={`/postdetails/${post?._id}`} className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500">
              View details
            </a>
            </div>
            
          </div>

          <div className="w-full h-px bg-gray-300 my-3"></div>

          {/* ===== الأزرار ===== */}
          <div className="flex justify-between items-center">

            <div
              
              className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg"
            >
              <i className="fa-regular fa-thumbs-up"></i>
              <span>Like</span>
            </div>

            <div
              
              className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg"
            >
              <i className="fa-regular fa-comment"></i>
              <span>Comment</span>
            </div>

            <div
              
              className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg"
            >
              <i className="fa-solid fa-share-nodes"></i>
              <span>Share</span>
            </div>

          </div>



        </div>
    
    </>
  )
}

export default ProfileApi