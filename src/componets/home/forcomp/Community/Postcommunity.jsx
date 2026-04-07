import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Postcommunity = ({ post }) => {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post?.comments || []);

  // جديد: Likes و Shares
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post?.likes?.length || 0);
  const [sharesCount, setSharesCount] = useState(post?.shares?.length || 0);

  const handleAddComment = () => {
    if (!commentText) return;
    const newComment = {
      text: commentText,
      image: null,
      user: { name: "You", image: "" },
      createdAt: new Date()
    };
    setComments(prev => [...prev, newComment]);
    setCommentText('');
  };

  const handleLike = () => {
    if (liked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setLiked(!liked);
  };

  const handleShare = () => {
    setSharesCount(prev => prev + 1);
    alert("Post shared!"); // ممكن تحط أي منطق مشاركة هنا
  };

  return (
    <div className="bg-white p-5 my-7 rounded-3xl shadow-md shadow-blue-950/20">

      {/* Header */}
      <div className="flex items-center mb-3">
        <img
          className="w-12 h-12 rounded-full"
          src={post?.user?.image || 'https://picsum.photos/40'}
          alt="profile"
        />
        <div className="ml-3">
          <h1 className="text-sm font-semibold">{post?.user?.name || "Anonymous"}</h1>
          <span className="text-xs text-gray-500">{new Date(post?.createdAt).toLocaleString()}</span>
        </div>
      </div>

      {/* Post Text & Image */}
      <p className="mb-3">{post?.body}</p>
      {post?.image && <img src={post.image} alt="post" className="w-full rounded-2xl mb-3" />}

      {/* Actions */}
      <div className="flex justify-between items-center gap-6 text-gray-700 font-medium mb-3">
        <div className="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg" onClick={handleLike}>
          <i className={`fa-solid fa-thumbs-up ${liked ? 'text-blue-600' : ''}`}></i>
          <span>{likesCount}</span>
          <span>Like</span>
        </div>
        <div className="flex items-center gap-5">
          <span>{sharesCount} Shares</span>
          <span>{comments.length} Comments</span>
          <Link className="text-sm text-blue-800" to={`/postdetails/${post?.id}`}>  View Details</Link>
         
        </div>
      </div> 

      {/* Buttons */}
      <div className="flex justify-between items-center mb-3">
        <button onClick={handleLike} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100">
          <i className="fa-regular fa-thumbs-up"></i> Like
        </button>
        <button
          onClick={() => setShowCommentBox(prev => !prev)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          <i className="fa-regular fa-comment"></i> Comment
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          <i className="fa-solid fa-share-nodes"></i> Share
        </button>
      </div>

      {/* Comment Box */}
      {showCommentBox && (
        <div className="mt-3 space-y-3">
          <div className="relative">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full p-3 pr-14 border border-gray-300 rounded-xl resize-none outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Write a comment..."
            />
            <button
              onClick={handleAddComment}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 text-lg hover:scale-110 transition"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>

          {/* Display Comments */}
          {comments.map((comment, i) => (
            <div key={i} className="flex gap-2 items-start">
              <img src={comment.user?.image || 'https://picsum.photos/40'} className="w-8 h-8 rounded-full" alt="" />
              <div>
                <div className="bg-gray-100 p-3 rounded-2xl text-sm max-w-xs">
                  <p>{comment.text}</p>
                  {comment.image && <img src={comment.image} alt="comment" className="mt-2 rounded-lg max-h-40" />}
                </div>
                <div className="flex items-center gap-3 p-2 text-xs text-gray-500">
                  <span>{new Date(comment.createdAt).toLocaleString()}</span>
                  <span>Like (0)</span>
                  <span>Reply</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Postcommunity;