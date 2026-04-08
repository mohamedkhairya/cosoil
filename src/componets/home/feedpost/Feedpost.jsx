import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { useMutation  , useQueryClient} from '@tanstack/react-query';
import Picker from 'emoji-picker-react';
import { Authcontext } from './../../Authcontext/Authcontextprovider';
import axios from 'axios';
import toast from 'react-hot-toast';

const Feedpost = ({ post, isPostDetails }) => {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentImage, setCommentImage] = useState(null);
  const [comments, setComments] = useState(post?.comments || []);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Track likes and shares
  const [likes, setLikes] = useState(post?.likes?.length || 0);
  const [liked, setLiked] = useState(false);
  const [shares, setShares] = useState(post?.shares?.length || 0);

  const [shareMenuOpen, setShareMenuOpen] = useState(false); 
  const shareRef = useRef();
  const [openMenu, setOpenMenu] = useState(false); 
  const menuRef = useRef();

const { userData } = useContext(Authcontext);
  
  const currentUserId = userData?._id; 

  const postOwnerId = post?.user?._id || post?.user;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpenMenu(false);
      if (shareRef.current && !shareRef.current.contains(event.target)) setShareMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Add comment
  const handleAddComment = () => {
    if (!commentText && !commentImage) return;
    const newComment = { 
      text: commentText, 
      image: commentImage ? URL.createObjectURL(commentImage) : null,
      user: { name: "You", image: "" }, 
      createdAt: new Date() 
    };
    setComments(prev => [...prev, newComment]);
    setCommentText('');
    setCommentImage(null);
    setShowEmojiPicker(false);
  };

  const handleCommentImage = (e) => {
    const file = e.target.files[0];
    if (file) setCommentImage(file);
  };

  const onEmojiClick = (emojiObject) => {
    setCommentText(prev => prev + emojiObject.emoji);
  };

  // Toggle like
  const toggleLike = () => {
    if (liked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setLiked(!liked);
  };

  // Handle share
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin + `/postdetails/${post?.id}`);
    alert('Post link copied!');
    setShareMenuOpen(false);
    setShares(prev => prev + 1);
  };

  const handleShare = (platform) => {
    alert(`Shared on ${platform}!`);
    setShareMenuOpen(false);
    setShares(prev => prev + 1);
  };

     function deletMypost(){
   return  axios.delete(`https://route-posts.routemisr.com/posts/${post?.id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      }

      const Query = useQueryClient (); 

      const {isPending, mutate } = useMutation({
        mutationFn: deletMypost,
        onSuccess: () =>{
            toast.success("Post deleted successfully!");
            Query.invalidateQueries({queryKey : ['posts']})
        }, 
        onError: () => {
            toast.error("Failed to delete post. Please try again.");
        }, 
        onSettled: () => {

        },


      }); 

  return (
    <div className="bg-white p-5 my-7 rounded-3xl shadow-md shadow-blue-950/20">

      {/* Header */}
      <div className="flex items-center justify-between">  
        <div className="flex items-center mb-3">
          <img
            className="w-12 h-12 rounded-full"
            src={post?.user?.photo || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Vrl23N_uke2OXapUMBcJWXJd8G94ZcYDbQ&s'}
            alt="profile"
          />
          <div className="ml-3">
            <h1 className="text-sm font-semibold">{post?.user?.name || "Anonymous"}</h1>
            <span className="text-xs text-gray-500">{new Date(post?.createdAt).toLocaleString()}</span>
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
                <i className
                ="fa-solid fa-pen"></i> Update
              </button>
                <button
                      disabled={isPending} // تعطيل الزر أثناء الحذف
                      onClick={() => mutate()}
                      className={`w-full text-left px-4 py-2 rounded-2xl cursor-pointer hover:bg-red-100 text-red-600 text-sm flex items-center gap-2 ${isPending ? 'opacity-50' : ''}`}
                    >
                      {isPending ? (
                        <i className="fa-solid fa-spinner fa-spin"></i>
                      ) : (
                        <i className="fa-solid fa-trash"></i>
                      )}
                      {isPending ? "Deleting..." : "Delete"}
                    </button>
              <button className="w-full text-left px-4 py-2 rounded-2xl cursor-pointer hover:bg-red-100 text-sm flex items-center gap-2" onClick={() => { console.log("Delete clicked for post:", post?.id); setOpenMenu(false); }}>
                <i className="fa-solid fa-save"></i> Save
              </button>
            </div>
          )}
        </div>
        )

        }
       


      </div>

      {/* Post Text & Image */}
      <p className="mb-3">{post?.body}</p>
      {post?.image && <img src={post?.image} alt="post" className="w-full rounded-2xl mb-3" />}

      {/* Actions */}
      <div className="flex justify-between items-center gap-6 text-gray-700 font-medium mb-3">
        <div className="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg" onClick={toggleLike}>
          <i className={`fa-solid fa-thumbs-up ${liked ? 'text-blue-600' : ''}`}></i>
          <span>{likes}</span>
          <span>Like</span>
        </div>
        <div className="flex items-center gap-5">
          <span>{shares} Shares</span>
          <span>{comments.length} Comments</span>
          {isPostDetails && (
            <Link className="text-sm text-blue-800" to={`/postdetails/${post?.id}`}>View Details</Link>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center mb-3 relative">
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100" onClick={toggleLike}>
          <i className="fa-regular fa-thumbs-up"></i> Like
        </button>
        <button onClick={() => setShowCommentBox(prev => !prev)} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100">
          <i className="fa-regular fa-comment"></i> Comment
        </button>

        {/* Share button */}
        <div ref={shareRef} className="relative">
          <button onClick={() => setShareMenuOpen(prev => !prev)} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100">
            <i className="fa-solid fa-share-nodes"></i> Share
          </button>
          {shareMenuOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border animate-fadeIn z-50">
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm" onClick={handleCopyLink}>🔗 Copy Link</button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm" onClick={() => handleShare('Facebook')}>📘 Share to Facebook</button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm" onClick={() => handleShare('Twitter')}>🐦 Share to Twitter</button>
            </div>
          )}
        </div>
      </div>

      {/* Comment Box */}
      {showCommentBox && (
        <div className="mt-3 space-y-3">
          <div className="relative">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full p-3 pr-32 border border-gray-300 rounded-xl resize-none outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Write a comment..."
            />
            <button onClick={handleAddComment} className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 text-lg hover:scale-110 transition">
              <i className="fa-solid fa-paper-plane"></i>
            </button>
            <label className="absolute right-16 top-1/2 -translate-y-1/2 cursor-pointer text-green-600 text-lg">
              <i className="fa-regular fa-image"></i>
              <input type="file" accept="image/*" className="hidden" onChange={handleCommentImage} />
            </label>
            <button onClick={() => setShowEmojiPicker(prev => !prev)} className="absolute right-28 top-1/2 -translate-y-1/2 text-yellow-500 text-lg">
              <i className="fa-regular fa-face-smile"></i>
            </button>
            {showEmojiPicker && (
              <div className="absolute bottom-12 right-0 z-50">
                <Picker onEmojiClick={onEmojiClick} />
              </div>
            )}
          </div>

          {commentImage && (
            <div className="mt-2">
              <img src={URL.createObjectURL(commentImage)} alt="preview" className="w-32 h-32 object-cover rounded-xl" />
            </div>
          )}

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

export default Feedpost;