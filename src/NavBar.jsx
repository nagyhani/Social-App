import React, { useContext, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { UserContext } from './UserContext'
import { initFlowbite } from 'flowbite'

import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarToggle,
} from "flowbite-react";



export default function NavBar() {

     useEffect(()=>{
          initFlowbite()
      },[])
  

function logout(){
  localStorage.removeItem('token')

  setUser(null)
nav('/')

}

let nav = useNavigate()
  let {user,setUser} = useContext(UserContext)
  return (
    <>
    <div className='dark'>
         <Navbar  className='fixed top-0 w-full h-15 container px-5 z-50'>
            
        <Link to= "Pages"><img src="https://flowbite.com/docs/images/logo.svg" alt="Flowbite React Logo" /></Link>
       
     


        {user ? <>

       
      <div className="flex ">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img={user.photo} rounded />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">{user.name}</span>
            <span className="block truncate text-sm font-medium">{user.email}</span>
          </DropdownHeader>
          <DropdownItem><Link to = "Profile">Profile</Link></DropdownItem>
          <DropdownItem><Link to = "EditProfile">Edit Profile</Link></DropdownItem>
         
          <DropdownDivider />
          <DropdownItem onClick={logout}>Sign out <i class="fa-solid fa-arrow-right-from-bracket ms-1.5"></i></DropdownItem>
        </Dropdown>
        
      </div>

      
        </> : <>
        <ul className='ms-auto flex'>

                <li>
         <NavLink to="Login" className="block py-2 mr-4 px-3 text-white  rounded-sm md:bg-transparent  md:p-0 dark:text-white hover:text-blue-700 " aria-current="page">Register</NavLink>
       </li>
        <li>
          <NavLink to="/" className="block py-2 px-3 text-white rounded-sm md:bg-transparent  md:p-0 dark:text-white hover:text-blue-700" aria-current="page">Login</NavLink>
          </li>
        

        </ul>

  
     
         </>}
       

    
    </Navbar>

    </div>




  
    </>
  )
   
}




