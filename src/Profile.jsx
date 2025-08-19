import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from './UserContext'
import axios from 'axios'
import { Link } from 'react-router';
import CreateComment from './CreateComment';
import PostOptions from './PostOptions';
import UpdateComment from './UpdateComment';

export default function Profile() {
 let {user} = useContext(UserContext)
  let [val , setVal] = useState([])

useEffect(()=>{

  if(user?._id){
    getUserData()

  }


  
},[])


async function getUserData(){

  let {data} = await axios.get(`https://linked-posts.routemisr.com/users/${user._id}/posts?limit=10` , {
    headers: {
      token: localStorage.getItem('token')
    }
  })

  console.log(data.posts)
  
  if(data.message == 'success'){
    setVal(data.posts)
  }
  

}


 
  return (
    <>
    <div  className='container p-5 mt-15 mx-auto md:w-2/3 xs: container-fluid xs: w-full'>

      <div className='p-8 bg-white rounded-2xl'>
        <img className='w-40 h-40 rounded-full mb-3.5' src={user?.photo} alt="" />

      <h1 className='font-bold text-2xl m-2'> Name : {user?.name}</h1>
      <h2 className='font-bold text-2xl m-2'> Email : {user?.email}</h2>
      <p className='font-bold text-2xl m-2'>Created at : {new Date().toDateString(user?.createdAt)}</p>
      
      </div>
    
  
    </div>


    <div className=' container p-5 mt-15 mx-auto md:w-2/3 xs: container-fluid xs: w-full '>
      { val.length > 0  ? val.map((post)=>{
         let {_id,body,image,user:{name , photo} ,createdAt, comments} = post
         let postUserId = post.user._id
        let userLogin = user._id
        let CommentCreator = "689154fdfcf033c8b80fb526"

        return <div className='container bg-white p-10 rounded-2xl  mx-auto mt-7 h-2/3 md:w-3/4 xs: container-fluid xs: w-full' key={_id}>
             <div className="flex items-center gap-4 justify-between ">
         
           <div className="font-medium dark:text-white flex justify-center items-center">
                 <img className="w-10 h-10 rounded-full" src={photo} alt=""/>
               <div className='ms-2.5'>
                   {name} 
                    <span className='block text-sm text-gray-500 dark:text-gray-400'> {new Date(createdAt).toLocaleDateString()}   {new Date(createdAt).toLocaleTimeString}</span>
               </div>
              
             
             
           </div>
       
           {postUserId == userLogin &&  <PostOptions postId = {_id}/> }
       
          
       </div>
       

        <h5 className='my-3'> {body}</h5>
<img className='w-3/4 rounded-2xl mx-auto' src={image} alt="" />

<div className='flex justify-between mt-4'>
    <h6> {comments?.length} comments</h6>
    <Link to={'/PostDetails/' + _id} className='text-blue-600 underline cursor-pointer'>see Post Details</Link>
</div>

{ comments.length > 0 && <div className='mt-2.5 bg-zinc-400 rounded-2xl p-4 md:w-full xs: container-fluid xs: w-full'>

               <div className="flex items-center gap-4 justify-between ">
   
    <div className="font-medium dark:text-white flex  items-center">
       <img className="w-10 h-10 rounded-full" src={ photo } alt=""/>
        
        <div className="text-sm text-black mx-3"> <div>{comments[comments?.length -1].commentCreator?.name}</div> {new Date(createdAt).toLocaleDateString()}   {new Date(createdAt).toLocaleTimeString}</div>
    </div>
{
         comments.map((com)=>{
            console.log(com.commentCreator._id);
            console.log(CommentCreator == com.commentCreator._id);
            
             return CommentCreator == com.commentCreator._id && <UpdateComment postId = {comments[0]._id} name='test'/>


       })

       
        
       }

</div>

    <div className='bg-white rounded-3xl mt-2.5 p-2'>  <span className='mt-4'>{comments[comments?.length -1].content}</span></div>
   
</div>}

<CreateComment postId={post._id}/>
        </div>
      }) : <div className= '  flex justify-center items-center h-80' ><span className="loader"></span></div> }
    </div>
    
    </>



  )
}
