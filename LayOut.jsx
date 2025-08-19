import React from 'react'

import { Outlet } from 'react-router'
import NavBar from './src/NavBar.Jsx'

export default function LayOut() {
  return (
    <div className='bg-zinc-300 min-h-screen'><NavBar/>
    <Outlet/>
    </div>
  )
}
