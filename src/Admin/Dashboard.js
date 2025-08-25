import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className='container-fluid px-0 dashboard'>
        <div className='py-4 border-bottom'>
            <h1 className='text-center'>Admin Panel</h1>
        </div>
        <section className='d-flex'>
            <aside>
                <NavLink to='addcertificate'>
                    <button>
                        Issue Certificate
                    </button>
                </NavLink>

                <NavLink to='viewcertificate'>
                    <button>
                        View Issued Certificate
                    </button>
                </NavLink>
            </aside>
            <div className='dashboard-main'>
                <Outlet/>
            </div>
        </section>
        <div className='py-3 border-top text-center'>
            <h3>Admin Panel Designed & Developed By Dev Karwa &copy; </h3>
        </div>
    </div>
  )
}

export default Dashboard