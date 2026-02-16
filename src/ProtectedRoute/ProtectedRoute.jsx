import React from 'react'
import { useAut } from '../Context/AuthContext'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({children}) {
    const {user} = useAut()

    if(!user){
        return <Navigate to='login'/>
    }
  return children
}

export default ProtectedRoute