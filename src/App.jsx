import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router';
import Login from './Login';
import Signin from './Signin';
import  { Toaster } from 'react-hot-toast';
import Pages from './Pages';
import LayOut from '../LayOut';
import PostDetails from './PostDetails';
import { UserContextProvider } from './UserContext';
import EditProfile from './EditProfile';
import Profile from './Profile';
import { ProtectedRouting } from './ProtectedRouting';
import NotFound from './NotFound';
import { initFlowbite } from 'flowbite';


export default function App() {

  useEffect(()=>{
    initFlowbite()
  },[])

    let Routes = createBrowserRouter([{
        path:'/' , element: <LayOut/>, children: [
            {index: true, element: <Signin/>},
            {path:'Login', element: <Login/>},
            {path:'EditProfile', element: <ProtectedRouting><EditProfile/></ProtectedRouting>},
            {path:'Profile', element: <ProtectedRouting><Profile/></ProtectedRouting>},
            {path:'Pages', element: <ProtectedRouting><Pages/></ProtectedRouting>},
             {path:'PostDetails/:id', element: <ProtectedRouting><PostDetails/></ProtectedRouting>},
             {path:'*', element: <NotFound/>},

          
        ]
    }])
  return (
    <>

    <UserContextProvider>
       <RouterProvider router={Routes}/>
    <Toaster/>
    </UserContextProvider>
   
    </>
  )
}
