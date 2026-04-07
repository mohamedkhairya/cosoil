import React from 'react'
import Caruetpost from '../feed/Caruetpost'
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Postcommunity from './Postcommunity';

const Community = () => {

  const getAllposts = () => {
    return axios.get(
      "https://route-posts.routemisr.com/posts",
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

  if (isLoading) return <p>جارٍ التحميل...</p>;
  if (isError) return <p>حدث خطأ أثناء جلب البوستات</p>;


  return (
    <div>
  <Caruetpost/>    
 
    {data?.data.data.posts.map((postItem) => (
        <Postcommunity key={postItem._id} post={postItem} />
      ))}  
  
</div>
  )
}

export default Community
