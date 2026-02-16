import React, { useState } from 'react'
import { useAut } from '../Context/AuthContext'
import Profile from './Profile'
import { useNavigate } from 'react-router-dom'



function Login() {
    const {user,login} = useAut()
    const navigate = useNavigate()
    const [name,setName] = useState('')
    const handling =()=>{
        login(name)
        navigate('/')
    }
  return (
    <div>
        {!user ? <div>
            <div className='h-screen  flex justify-center items-center gap-4 bg-gradient-to-r from-violet-400 to-cyan-400'>
               <div className='flex flex-col gap-4 border-2 p-14 rounded-xl bg-blue-200'>
                <h1 className='text-center animate-bounce text-xl font-bold'>Login Your Account</h1>
                <input type="text"  placeholder='Enter Your Name' onChange={(e)=>setName(e.target.value)}
                className='p-2 rounded-xl bg-white focus:outline-none'/>
                <button onClick={handling} className='bg-black text-white p-[5px] rounded-lg cursor-pointer
                transition duration-200 hover:scale-105'>Login</button>
                </div> 
            </div>
        </div>:<Profile/>}
    </div>
  )
}

export default Login