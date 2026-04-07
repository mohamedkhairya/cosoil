import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Feedpost from '../home/feedpost/Feedpost';

const Postdetails = ({post}) => {

  const { id } = useParams();

  const SinglePost = () => {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["post", id],
    queryFn: SinglePost,
  });
console.log(data)
console.log(post)

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div className='container mx-auto max-w-[50%]'>
      <Feedpost post={data?.data.data.post} isPostDetails={false} />
      
    </div>
  );
};

export default Postdetails;