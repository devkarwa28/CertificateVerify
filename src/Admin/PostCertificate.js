import axios from 'axios'
import React, { useEffect, useState } from 'react'

const PostCertificate = () => {
    const [details,setDetails] = useState({})
    const updateCertificate = (e) =>{
        setDetails({...details,[e.target.name]: e.target.value})
    }
    const {name,email,mobileNo,courseName,startDate,endDate,issueDate,certificateCode} = details;
    const submitData = (e) =>{
        e.preventDefault();
        axios.post(`http://localhost:4000/certificates`,details)
        .then(()=>alert('Certificate Issued Successfully'))
        .catch((err)=>console.log(err))
    }
  return (
    <div className= 'add-certificate container py-4'>
        <h1 className=' text-center mb-3'>Issue Certificate</h1>
        <form onSubmit={submitData} className='w-50 m-auto shadow p-4'>
            <input type='text' name='name' onChange={updateCertificate} className='form-control' placeholder='Enter the Name' />
            <input type='text' name='email' onChange={updateCertificate} className='form-control' placeholder='Enter Email' />
            <input type='text' name='mobileNo' onChange={updateCertificate} className='form-control' placeholder='Enter Mobile No.' />
            <input type='text' name='courseName'onChange={updateCertificate} className='form-control' placeholder='Enter Your Course Name'  />
            <input type='date' name='startDate' onChange={updateCertificate} placeholder='Enter Start Date of Course' className='form-control'/>
            <input type='date' name='endDate' onChange={updateCertificate} className='form-control'/>
            <input type='date' name='issueDate' onChange={updateCertificate} className=' form-control' placeholder='Enter Issuing Date Of Certificate'/>
            <input type='text' name='certificateCode' onChange={updateCertificate} className=' form-control' placeholder='Enter Certificate Code'/>
            <input type='submit' value='Issue' className='btn btn-primary'/>

        </form>
    </div>
  )
}

export default PostCertificate