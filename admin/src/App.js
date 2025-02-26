import React, { useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Add from './pages/Add'
import { ToastContainer} from 'react-toastify';
import Orders from './pages/Orders'
import List from './pages/List'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { useState } from 'react'
import Logging from './components/Logging'
export const backendUrl = process.env.REACT_APP_BACKEND_URL
export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):'')
  useEffect(()=>{
    localStorage.setItem('token',token)
  },[token])
  return (
    <div className='bg-gray-50 min-h-screen'>
      <ToastContainer/>
      {token === "" ? <Logging token={token} setToken={setToken} /> : <Router >

        <>
          <Navbar setToken= {setToken} />
          <hr />
          <div className='flex w-full'>
            <Sidebar />
            <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base">
              <Routes>
                <Route path="/" element={<Add token={token}/>} />
                <Route path="/orders" element={<Orders token={token}/>} />
                <Route path="/list" element={<List token={token}/>} />
              </Routes>
            </div>


          </div>
        </>

      </Router>}
    </div>
  )
}
