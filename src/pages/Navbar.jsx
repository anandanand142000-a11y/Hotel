import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAut } from '../Context/AuthContext'


function Navbar({search,setSearch}) {
    const {user} = useAut()
    const firstLetter = user?.charAt(0).toUpperCase()

  return (
    <div className='bg-gradient-to-r from-orange-500 via-red-500 to-green-400
 p-4'>
        <div className='flex flex-row justify-between'>
            <div>
                <input type="text" placeholder='Your Food' className='p-[5px] w-[250px] rounded-lg bg-white md:w-[600px] focus:outline-none'
                value={search} onChange={(e)=>setSearch(e.target.value)}/>
            </div>
            <div className='flex gap-4'>
                <Link to='/' className='text-xl font-bold md:text-2xl font-extrabold 
                transition duration-200 hover:scale-110 hover:text-yellow-400'>Home</Link>
                {!user ? <Link to='/login' className='text-xl font-bold md:text-2xl font-extrabold
                transition duration-200 hover:scale-110 hover:text-yellow-400'>Login</Link>:<Link to='/profile' 
                className='w-10 h-10 bg-white text-green-600 
                        rounded-full flex items-center 
                        justify-center font-bold'>{firstLetter}</Link>}
            </div>
        </div>
    </div>
  )
}

export default Navbar