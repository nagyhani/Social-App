import React, { useContext, useRef } from 'react'
import { UserContext } from './UserContext'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'react-hot-toast';

export default function CreatePost() {

    let {register, handleSubmit} = useForm()
    let inputImage = useRef()


    async function handelPost(obj){

        let formData = new FormData()
        formData.append("body" ,obj.body)
        formData.append("image" , inputImage.current.files[0])

        let {data} = await axios.post('https://linked-posts.routemisr.com/posts' , formData ,{
            headers : {
                token : localStorage.getItem('token')
            }
        })

        console.log(data);

        if(data.message == 'success'){
            toast.success('Post Created')

            setTimeout(()=>{
                window.location.reload()
            } , 1000)
        }
        

    }


    let {user} =useContext(UserContext)
  return (
    <div className=' p-7 rounded-2xl bg-white'>
        <form onSubmit={handleSubmit(handelPost)} className='w-full'>
            <h6 className='mb-1.5'>Post Something</h6>
            <hr className='text-zinc-400' />

            <div className='flex my-2 justify-center items-center'>
                <img className="w-12 h-10 rounded-full" src={user?.photo} alt={user?.name}/>
                <input {...register('body')} type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mx-2.5" placeholder="What's on your mind ?"  />
                <label  htmlFor="file_input"><i className="fa-solid fa-image text-2xl text-blue-600 cursor-pointer"></i></label>
<input ref={inputImage} className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400" aria-describedby="file_input_help" id="file_input" type="file" hidden/>
                
                
            </div>
             <button type="submit" className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  px-5 py-2.5 cursor-pointer">Add Post</button>
        </form>
    </div>
  )
}
