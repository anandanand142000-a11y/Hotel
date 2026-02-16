import React from 'react'
import { useAut } from '../Context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from './Navbar'

function Profile() {
    const {logout,user} = useAut()
    const navigate = useNavigate()

    const name = user.toUpperCase()

    const handleLogout=()=>{
        logout()
        navigate('/login')
    }
    
  return (
    <div>
        <div className='flex flex-col h-screen justify-center items-center gap-4 bg-amber-200'>
          <h1 className='text-2xl font-black animate-bounce'>Welcome {name} !</h1>
          <button className='text-xl font-bold bg-white rounded-xl p-2' onClick={handleLogout}>Log Out</button>
          <Link to='/' className='font-black text-fuchsia-600 underline'>Go To Home</Link>
        </div>
        
    </div>
  )
}

export default Profile