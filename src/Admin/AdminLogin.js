import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminLogin = () => {
    const navigate = useNavigate()
    const [credentials,setCredentials] = useState({})

    const updateLogin = (e) =>{
        setCredentials({...credentials,[e.target.name]: e.target.value})
    }
    const loginCheck = (e) =>{
        e.preventDefault();
        const {username,password} = credentials;
        if(username === "devkarwa28" && password === "7611"){
            navigate('/dashboard')
        }
        else{
            alert('Login Credentials Invalid')
        }
    }
  return (
    <div className='admin-login d-flex'>
        <div className='w-100 justify-content-center align-content-center'>
            <h1 className='text-center mb-3'>Welcome To Admin Panel</h1>
        <form onSubmit={loginCheck} className='m-auto'>
            <input type='text' onChange={updateLogin} name='username' placeholder='Enter Your Username' className='form-control mb-3'/>
            <input type='password' onChange={updateLogin} name='password' placeholder='Enter Your Password' className=' form-control mb-4'/>
            <input type='submit' value='Login' className='btn btn-primary'/>
        </form>
        </div>
    </div>
  )
}

export default AdminLogin