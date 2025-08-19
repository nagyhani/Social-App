import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router"; 
import { UserContext } from "./UserContext";
import CreatePost from "./CreatePost";
import PostOptions from "./PostOptions";
import toast from "react-hot-toast";
import CreateComment from "./CreateComment";
import UpdateComment from "./UpdateComment";

export default function Pages() {
  const [postsList, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const { user } = useContext(UserContext);

  useEffect(() => {
    getAllPosts();
  }, [page]); 

  async function getAllPosts() {
    try {
      const { data } = await axios.get(
        `https://linked-posts.routemisr.com/posts?limit=15&sort=-createdAt&page=${page}`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      if (data.message === "success") {
        setPosts(data.posts);
      }
    } catch (err) {
      console.error("Fetch posts error:", err);
      toast.error("Failed to fetch posts");
    }
  }

  return (
    <div className="container md:w-2/3 mx-auto p-4 my-4 mt-15">
    
      <CreatePost />

    
      {postsList.length > 0 ? (
        postsList.map((post) => {
          const {
            _id,
            body,
            image,
            user: { name, photo, _id: postUserId },
            createdAt,
            comments,
          } = post;

          const userLogin = user?._id;
          const commentCreator = "689154fdfcf033c8b80fb526"; 

          return (
            <div key={_id} className="bg-white mt-4 p-4 rounded-2xl shadow">
            
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img className="w-10 h-10 rounded-full" src={photo} alt="" />
                  <div className="ms-3">
                    <p className="font-medium">{name}</p>
                    <span className="block text-sm text-gray-500">
                      {new Date(createdAt).toLocaleDateString()}{" "}
                      {new Date(createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>

              
                {postUserId === userLogin && <PostOptions postId={_id} />}
              </div>

            
              <h5 className="my-3">{body}</h5>
              {image && (
                <img
                  className="w-3/4 rounded-2xl mx-auto"
                  src={image}
                  alt="post"
                />
              )}

         
              <div className="flex justify-between mt-4">
                <h6>{comments?.length} comments</h6>
                <Link
                  to={`/PostDetails/${_id}`}
                  className="text-blue-600 underline cursor-pointer"
                >
                  See Post Details
                </Link>
              </div>

              {comments?.length > 0 && (
                <div className="mt-3 bg-gray-100 rounded-2xl p-3">
                  <div className="flex items-center">
                    <img
                      className="w-10 h-10 rounded-full"
                      src={photo}
                      alt=""
                    />
                    <div className="ms-3">
                      <p className="text-sm font-medium">
                        {comments[comments.length - 1]?.commentCreator?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(
                          comments[comments.length - 1]?.createdAt
                        ).toLocaleDateString()}{" "}
                        {new Date(
                          comments[comments.length - 1]?.createdAt
                        ).toLocaleTimeString()}
                      </p>
                    </div>

                     {comments.map((com) =>
                    commentCreator === com.commentCreator._id ? (
                      <div className="ms-auto">  <UpdateComment key={com._id} postId={com._id} name="test"/></div>
                     
                    ) : null
                  )}

                  </div>

                
                 

                  <div className="bg-white rounded-2xl mt-2 p-2">
                    <span>
                      {comments[comments.length - 1]?.content}
                    </span>
                  </div>
                </div>
              )}

            
              <CreateComment postId={_id} />
            </div>
          );
        })
      ) : (
        <div className="flex justify-center items-center h-80">
          <span className="loader"></span>
        </div>
      )}

    
      <nav className="mt-6 flex justify-center">
        <ul className="flex items-center space-x-1 h-8 text-sm">
        
          <li>
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
            >
              Prev
            </button>
          </li>

       
          {Array.from({ length: 10 }).map((_, i) => (
            <li key={i}>
              <button
                onClick={() => setPage(i + 1)}
                className={`flex items-center justify-center px-3 h-8 leading-tight border ${
                  page === i + 1
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-500 border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                }`}
              >
                {i + 1}
              </button>
            </li>
          ))}

      
          <li>
            <button
              onClick={() => setPage((prev) => prev + 1)}
              className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700"
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
