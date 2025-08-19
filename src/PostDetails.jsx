import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import UpdateComment from './UpdateComment'


export default function PostDetails() {

    let {id} =useParams()

     let [post ,setPost] = useState(null)

useEffect(()=>{
    getSinglePost()
},[])
    async function getSinglePost(){
        let {data} = await axios.get(`https://linked-posts.routemisr.com/posts/${id}` ,{
            headers: {
                token : localStorage.getItem('token')
            }

        })
        setPost(data.post)
        console.log(data.post);
        
    }
  return (
  <div className='container  w-2/3 mx-auto  p-4 mt-12'>
     { post ? <div  className='bg-white mt-3.5 p-4 rounded-2xl container'>
            <div class="flex items-center gap-4 ">
    <img class="w-10 h-10 rounded-full" src={post.user.photo} alt=""/>
    <div class="font-medium dark:text-white">
        <div>{post.user.name}</div>
        <div class="text-sm text-gray-500 dark:text-gray-400">{new Date(post.createdAt).toLocaleTimeString()}</div>
    </div>
</div>

<h5 className='my-3'> {post.body}</h5>
<img className='w-3/4 mx-auto rounded-2xl' src={post.image} alt="" />

<div className='flex justify-between mt-4'>
    <h6> {post.comments.length} comments</h6>
    
</div>

{post.comments.map((comment)=>{
    return <div className='mt-2.5 bg-zinc-400 rounded-2xl p-4'>

               <div class="flex items-center gap-4 justify-between ">
    
    <div class="font-medium dark:text-white flex">
        <img class="w-10 h-10 rounded-full mx-3" src={post.user.photo} alt=""/>
        <div>{comment.commentCreator.name} <div class="text-sm text-gray-500 dark:text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}   {new Date(comment.createdAt).toLocaleTimeString}</div></div>
        
    </div>
     <UpdateComment postId={comment[0]?._id}/>
</div>

    
    <span>{comment.content}</span>
   
</div>

})}

        </div> : <div className= '  flex justify-center items-center h-80' ><span className="loader"></span></div> }
  </div>
  )
}
