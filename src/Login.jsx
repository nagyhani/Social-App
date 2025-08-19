import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useForm} from "react-hook-form"
import { useNavigate, Link } from 'react-router'
import toast from 'react-hot-toast';
import { zodResolver } from "@hookform/resolvers/zod"
import * as Zod from "zod"


const schema = Zod.object({
  name: Zod.string().nonempty("Name is required").min(3,'min number of characters is 3').max(20,'max number of characters is 20'),
  email: Zod.string().nonempty("Email is required").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'Email is invalid '),
  password: Zod.string().nonempty("Password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ , 'Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character:'),
  rePassword : Zod.string().nonempty("Confirming password is required"),
  gender: Zod.string().regex(/^(male|female)$/),

  
  dateOfBirth : Zod.coerce.date().refine((val)=>{
    let todayDate = new Date().getFullYear()
    let userDate = val.getFullYear()
    return (todayDate - userDate) >= 18 
  } , 'Age must be 18 or bigger')
}).refine((val)=> val.password === val.rePassword, {
  message: "Passwords don't match",
    path: ["rePassword"], 
} )

export default function Login() {
let navigate = useNavigate()

let {register, handleSubmit , formState:{errors}} = useForm({
  resolver: zodResolver(schema)
})




async function handelRegister(value){


  let {data} =  await axios.post('https://linked-posts.routemisr.com/users/signup' , value).catch((err)=>{
    console.log('error' ,err);
    toast.error(err.response.data.error)
    
  })

  if(data?.message =='success'){
    toast.success('Successfully Resgisterd')
    navigate('/')
  }

  console.log(data);
  
}




  return (
    <div className='mt-15 p-5'>

<form onSubmit={handleSubmit(handelRegister)} className="max-w-sm mx-auto">
     <div className="mb-5">
    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Name</label>
    <input {...register("name")} type="text" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="EX: Nagy Hani"  />

    {errors.name && <p className='text-red-600'>{errors.name.message}</p>}
    </div>
  <div className="mb-5">
    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input {...register("email")} type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com"  />

    {errors.email && <p className='text-red-600'>{errors.email.message}</p>}
  </div>
  <div className="mb-5">
    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
    <input {...register("password")} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />

    {errors.password && <p className='text-red-600'>{errors.password.message}</p>}
    </div>
   <div className="mb-5">
    <label htmlFor="rePassword" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm password</label>
    <input  {...register("rePassword")} type="password" id="rePassword" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
    {errors.rePassword && <p className='text-red-600'>{errors.rePassword.message}</p>}
  </div>

  <div className="mb-5">
    <label htmlFor="dateOfBirth" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">date Of Birth</label>
    <input {...register("dateOfBirth")} type="date" id="dateOfBirth" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />

    {errors.dateOfBirth && <p className='text-red-600'>{errors.dateOfBirth.message}</p>}
   
  </div>

    <label htmlFor="gender" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Choose gender</label>
  <select {...register("gender")} id="gender" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
    
    <option value="male">Male</option>
    <option value="female">Female</option>
    {errors.gender && <p className='text-red-600'>{errors.gender.message}</p>}
   
  </select>


 
  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mt-3 cursor-pointer">Register</button>

  <Link to= '/'> <h6 className='mt-4 text-blue-700 underline'> Already have an account </h6></Link>
</form>
</div>
  )
}
