import axios from 'axios';
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form';
import { UserContext } from './UserContext';
import toast from 'react-hot-toast';

export default function CreateComment({postId}) {
let {user} = useContext(UserContext)

    let {register, handleSubmit} = useForm({
        defaultValues: {
            content: "",
            post : postId,
        }
    })

     async function addComment(val){
       let {data} = await axios.post('https://linked-posts.routemisr.com/comments', val, {headers:{
        token : localStorage.getItem('token')
       }})

       console.log(val);
       console.log(data);
       
      if(data.message == 'success'){
        toast.success('Comment Added')

        setTimeout(()=>{
            window.location.reload()
        },1000)
      }
       
     
    }


  return (
    <form onSubmit={handleSubmit(addComment)}>
<div className='border border-zinc-300 p-5 mt-3 rounded-xl'>
    <div className='flex'>
        <img className="w-12 h-10 rounded-full " src={user?.photo} alt="Rounded avatar"></img>
        <input {...register("content")} placeholder='Comment....' type="text" id="default-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500  ms-3"/>
         <input {...register('post')}  placeholder='Content' type="hidden" id="default-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500  ms-3"/>

    </div>

   <button  type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 w-full mt-3.5">Create Comment</button>
</div>
</form>

  )
}
