import React, {} from 'react';
import Caruetpost from './Caruetpost';
import Feedpost from '../../feedpost/Feedpost';
import axios from 'axios';
import { useQuery } from "@tanstack/react-query";
import Mypost from '../Mypost/Mypost';
import { Authcontext } from '../../../Authcontext/Authcontextprovider';

const Feed = () => {


  

  const getAllposts = () => {
    return axios.get(
      "https://route-posts.routemisr.com/posts/feed?only=following&limit=50",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );
  }
  
  

  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts", { filter: "following" }],
    queryFn: getAllposts,
  });

  console.log(data, "feeddata");

  if (isLoading) return <p>جارٍ التحميل...</p>;
  if (isError) return <p>حدث خطأ أثناء جلب البوستات</p>;


 

  return (
    <div>
      <Caruetpost />

      
      {data?.data.data.posts.map((postItem) => (
        <Feedpost key={postItem._id} post={postItem}   isPostDetails={true}/>
      ))}
    </div>
  )
}

export default Feed;