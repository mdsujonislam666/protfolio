import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const Root = () => {
  return (
    <div className='bg-[#1E1E1E]'>
        <Navbar />
        <Outlet />
        <Footer />
    </div>
  )
}

export default Root