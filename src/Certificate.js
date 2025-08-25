import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Certificate = () => {
  const {id} = useParams()
  const [oneCer,setOneCer] = useState({})

  useEffect(()=>{
    axios.get(`http://localhost:4000/certificates/${id}`)
    .then((res)=>setOneCer(res.data))
  })
  return (
    <>
    <div className='container-fluid p-5'>
        <div className='certificate'>
          <div className=' d-flex justify-content-between mb-2'>
            <h3>Certificate No.: <span>{oneCer.certificateCode}</span></h3>
            <h3>Date of Issue: <span>{oneCer.issueDate}</span></h3>
          </div>
            <h1 className='text-center'>Certificate For Completion</h1>
            <div className='text-center cer-name pt-5'>
              <h2>This Certificate Is Granted To</h2>
              <h2><span>{oneCer.name}</span></h2>
            </div>
            <h2 className='text-center'>
              For Successful Completion of the course "<span>{oneCer.courseName}</span>"
            </h2>
            <div className='d-flex justify-content-around mt-4 pb-4'>
              <h3>Mobile No :<span className='ms-2'>{oneCer.mobileNo}</span></h3>
              <h3>Email : <span>{oneCer.email}</span></h3>
            </div>
            <div className='d-flex justify-content-between mt-4'>
                <h3>Start Date of Course : <span>{oneCer.startDate}</span></h3>
                <h3 className='ms-5'>Completion Date of Course : <span>{oneCer.endDate}</span></h3>
            </div>
        </div>
    </div>
    </>
  )
}

export default Certificate