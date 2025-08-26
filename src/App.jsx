import React from 'react'
import './Reset.css'
import './App.css'
import {Routes, Route} from 'react-router'
import AboutMe from './Components/AboutMe/AboutMe'
import MainLayout from './Components/MainLayout'


function App() {


  return (
    <Routes>
      <Route path='/' element={<MainLayout/>}>
        <Route index element={<AboutMe/>}/>
        <Route path='about' element={<AboutMe/>}/>
      </Route>

    </Routes>
  )
}

export default App
