import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Login from './pages/Login'
import ProtectedRoute from './ProtectedRoute/ProtectedRoute'
import AuthProvider from './Context/AuthContext'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import Order from './pages/Order'


const router = createBrowserRouter([
  {
    path:'/',
    element:(
      <ProtectedRoute>
        <Home/>
      </ProtectedRoute>
    )
  },
  {
    path:'/login',
    element:<Login/>
  },
  {
    path:'/profile',
    element:<Profile/>
  },
  {
    path:'/order/:id',
    element:<Order/>
  },
  {
    path:'*',
    element:<NotFound/>
  }
])

function App() {
  return (
    <div>
      <AuthProvider>
        <RouterProvider  router={router} />
      </AuthProvider>
    </div>
  )
}

export default App