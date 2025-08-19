import React, { useContext } from 'react'
import axios from 'axios'
import { useForm} from "react-hook-form"
import { useNavigate ,Link } from 'react-router'
import toast from 'react-hot-toast';
import * as Zod from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import { UserContext } from './UserContext';




const schema = Zod.object({
  email: Zod.string().nonempty("Email is required").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'Email is invalid '),
  password: Zod.string().nonempty("Password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ , 'Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character:')

})


export default function Signin() {
let {getUserData} = useContext(UserContext)
 
let navigate = useNavigate()

let {register, handleSubmit, formState :{errors}} = useForm({
  resolver : zodResolver(schema)
})
async function handelRegister(value){
  let {data} =  await axios.post('https://linked-posts.routemisr.com/users/signin' , value).catch((err)=>{
    console.log('error' ,err);
    toast.error(err.response.data.error)
    
  })

  if(data?.message =='success'){
    toast.success('Successfully Login')
    localStorage.setItem('token' , data.token)
   getUserData()
    navigate('/Pages')
  }

  console.log(data);
  
}




  return (
    <div className='mt-10 p-10'>

<form onSubmit={handleSubmit(handelRegister)} className="max-w-sm mx-auto">
   
  <div className="mb-5 mt-14">
    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input {...register("email")} type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com"  />

    {errors.email && <p className='text-red-600'>{errors.email.message}</p>}
  </div>
  <div className="mb-5">
    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
    <input {...register("password")} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />

    {errors.password && <p className='text-red-600'>{errors.password.message}</p>}

   
    </div>
   

  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-1.5 cursor-pointer">Login</button>

   <Link to= 'Login'> <h6 className='mt-4 text-blue-700 underline'> Create New Account </h6></Link>
</form>
</div>
  )
}
