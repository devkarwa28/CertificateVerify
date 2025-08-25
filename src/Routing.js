import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './Home'
import AdminLogin from './Admin/AdminLogin'
import Certificate from './Certificate'
import Dashboard from './Admin/Dashboard'
import PostCertificate from './Admin/PostCertificate'
import ViewCertificate from './Admin/ViewCertificate'

const Routing = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/admin' element={<AdminLogin/>} />
        <Route path='/dashboard' element={<Dashboard/>}>
           <Route path='addcertificate' element={<PostCertificate/>}/>
           <Route path='viewcertificate' element={<ViewCertificate/>}/>
        </Route>
        <Route path='/certificate/:id' element={<Certificate/>}/>
    </Routes>
  )
}

export default Routing