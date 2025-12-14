import React from 'react'
import { Route, Routes } from 'react-router-dom'
import RegVehicle from './pages/RegVehicle'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ServiceRequestsPage from './pages/ServiceRequestsPage'

const App=()=>{
  return(
    <>
    <Routes>
      <Route path='/' element={<HomePage></HomePage>}></Route>
      <Route path='/regVeh' element={<RegVehicle></RegVehicle>}></Route>
      <Route path='/login' element={<LoginPage />}></Route>
      <Route path='/menu' element={<ServiceRequestsPage />}></Route>
      
    </Routes>
    </>
  )
}

export default App