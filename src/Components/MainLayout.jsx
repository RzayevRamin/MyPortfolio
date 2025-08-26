import React from 'react'
import './MainLayout.css'
import { Outlet } from "react-router";
import NavBar from './NavBar/NavBar';

function MainLayout() {
  return (
    <div className='mainLayoutContainer'>
        <NavBar/>
        <Outlet/>
    </div>
  )
}

export default MainLayout