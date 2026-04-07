import React, { useState } from "react";
import Picker from "emoji-picker-react";
import axios from "axios";
import toast from "react-hot-toast";

const Caruetpost = () => {

  const [showEmoji, setShowEmoji] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState('');
  const [text, setText] = useState("");
  const [privacy, setPrivacy] = useState("🌍 Public");
  const [uploadProgress, setUploadProgress] = useState(0); // نسبة التحميل
   const [posts, setPosts] = useState([]);

  // إضافة إيموجي
  const onEmojiClick = (emojiObject) => {
    setText((prev) => prev + emojiObject.emoji);
  };

  // رفع صورة
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setUploadProgress(0); // إعادة ضبط شريط التحميل
    }
  };

  // نشر البوست
  const handlePost = async () => {
    
    if (!text && !imageFile) return; 

    const formData = new FormData();
    if (imageFile) formData.append("image", imageFile);
    if (text) formData.append("body", text);

    try {
      const res = await axios.post(
        'https://route-posts.routemisr.com/posts',
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percent); // تحديث نسبة التحميل
          }
        }
      );
      

        toast.success("✅ Post published successfully!")
         setPosts((prev) => [res?.data.data.post, ...prev]);


      setImagePreview(null);
      setImageFile(null);
      setText("");
      setUploadProgress(0);

    } catch (error) {
      toast.error(error.response?.data?.message || "❌ Failed to publish post");
    }
  };

  return (
<>


    <div className="w-full mx-auto mt-15 md:mt-6 space-y-6">
      <div className="bg-white p-5 rounded-3xl shadow-md shadow-blue-950/40">

        {/* Header */}
        <div className="flex items-center mb-4">
          <img
            className="w-12 h-12 rounded-full"
            src="https://picsum.photos/id/1027/150/150"
            alt="profile"
          />
          <div className="ml-3 flex-1">
            <h1 className="text-sm font-semibold">Mohamed</h1>
            <div className="relative inline-block mt-1">
              <select 
                value={privacy}
                onChange={(e) => setPrivacy(e.target.value)}
                className="appearance-none text-xs text-gray-700 bg-gray-100 px-3 pr-8 py-1.5 rounded-full border border-gray-200"
              >
                <option value="public">🌍 Public</option>
                <option value="friends">👥 Friends</option>
                <option value="private">🔒 Only Me</option>
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
                ▼
              </div>
            </div>
          </div>
        </div>

        {/* textarea */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full bg-gray-100 p-3 rounded-3xl h-32 border border-gray-300 outline-none resize-none"
          placeholder="What's on your mind?"
        />

        {/* preview image */}
        {imagePreview && (
          <div className="relative mt-3">
            {/* زر إزالة الصورة */}
            <button
              onClick={() => {
                  setImagePreview(null);
                  setImageFile(null); 
                }}
              className="absolute top-2 right-2 bg-white rounded-full cursor-pointer p-1 shadow-md hover:bg-gray-200 transition"
            >
              <i className="fa-solid fa-xmark text-gray-700"></i>
            </button>

            {/* صورة المعاينة */}
            <img
              src={imagePreview}
              alt="preview"
              className="w-full rounded-2xl object-cover max-h-64"
            />

            {/* شريط التحميل */}
            {uploadProgress > 0 && (
              <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-200 rounded-b-2xl">
                <div
                  className="h-2 bg-blue-600 rounded-b-2xl transition-all"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            )}
          </div>
        )}

        <div className="w-full h-px bg-gray-300 my-4"></div>

        {/* actions */}
        <div className="flex items-center justify-between">
          <div className="flex gap-5">

            {/* upload image */}
            <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg">
              <i className="fa-regular fa-image text-green-600 text-lg"></i>
              <span className="text-sm font-medium">Photo/Video</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>

            {/* emoji */}
            <div
              className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg"
              onClick={() => setShowEmoji(!showEmoji)}
            >
              <i className="fa-regular fa-face-smile text-amber-500 text-lg"></i>
              <span className="text-sm font-medium">Feeling</span>
            </div>
          </div>

          {/* post button */}
          {/* post button */}


        <button
          onClick={handlePost}
          disabled={!text && !imageFile} // 🔹 الزرار غير مفعل لو مفيش محتوى
          className={`px-4 py-2 rounded-lg text-white ${
            !text && !imageFile
              ? 'bg-gray-400 cursor-not-allowed' // لون مختلف للزرار غير مفعل
              : 'bg-blue-900 hover:bg-indigo-600'
          }`}
        >
          Post
        </button>
        </div>

        {/* emoji picker */}
        {showEmoji && (
          <div className="mt-3">
            <Picker onEmojiClick={onEmojiClick} />
          </div>
        )}
      </div>
    </div>

{/* //next to */}
<div className="space-y-4">

  
  {posts.map((post, index) => (
    <div
      key={post._id || index}
      className="bg-white p-5 my-7 rounded-3xl shadow-md shadow-blue-950/50"
    >
      {/* Header */}
      <div className="flex items-center mb-3">
        <img
          className="w-12 h-12 rounded-full"
          src={post?.user?.image || "https://picsum.photos/40"}
          alt="profile"
        />
        <div className="ml-3">
          <h1 className="text-sm font-semibold">
            {post?.user?.name || "Anonymous"}
          </h1>
          <span className="text-xs text-gray-500">
            {new Date(post?.createdAt).toLocaleString()}
          </span>
        </div>
      </div>

      {/* Text */}
      <p className="mb-3">{post?.body}</p>

      <div className="w-full h-px bg-gray-300 my-3"></div>

      {/* Image */}
      {post?.image && (
        <img
          src={post.image}
          alt="post"
          className="w-full rounded-2xl mb-3"
        />
      )}

      {/* ===== عرض الأعداد ===== */}
      <div className="flex justify-between items-center gap-6 text-gray-700 font-medium mb-3">
        <div className="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg">
          <i className="fa-solid fa-thumbs-up text-blue-600 text-lg"></i>

          <span className="font-medium">
            {post?.likes?.length || 0}
          </span>

          <span className="font-medium">Like</span>
        </div>

        <div className="flex items-center gap-5">
          <span>{post?.shares?.length || 0} Shares</span>
          <span>{post?.comments?.length || 0} Comments</span>

          <a
            href={`/postdetails/${post?._id}`}
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            View details
          </a>
        </div>
      </div>

      <div className="w-full h-px bg-gray-300 my-3"></div>

      {/* ===== الأزرار ===== */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg">
          <i className="fa-regular fa-thumbs-up"></i>
          <span>Like</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg">
          <i className="fa-regular fa-comment"></i>
          <span>Comment</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg">
          <i className="fa-solid fa-share-nodes"></i>
          <span>Share</span>
        </div>
      </div>

     
      
    </div>
  ))}
</div>
    

</>


  );
};

export default Caruetpost;