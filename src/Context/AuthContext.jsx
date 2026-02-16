import React, { useState } from 'react'
import { useContext,createContext } from 'react'


const AuthContext = createContext()

function AuthProvider({children}) {
    const [user,setuser] = useState('')

    //login logic
    const login =(name)=>{
        setuser(name)
    }
    //logout logic
    const logout = ()=>{
        setuser(null)
    }
    
    return (
    <div>
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider

export const useAut = ()=>useContext(AuthContext)