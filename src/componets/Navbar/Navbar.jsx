import React from 'react'
import Nav from '../Nav/Nav'
import { Outlet } from 'react-router-dom'

export const Navbar = () => {
  return (
   <>
   <Nav/>
   
     <Outlet />
    
   </>
  )
}
