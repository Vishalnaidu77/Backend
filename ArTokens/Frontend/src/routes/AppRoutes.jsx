import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../layout/AuthLayout'
import Login from '../features/auth/pages/Login'
import Register from '../features/auth/pages/Register'
import MainLayout from '../layout/MainLayout'
import Home from '../pages/Home'
import Private from './protected/Private'
import Public from './protected/Public'
import { axiosInstance } from '../config/axiosInstance'
import { useDispatch } from 'react-redux'
import { addUser, removeUser } from '../features/auth/AuthState'

const AppRoutes = () => {

    const dispatch = useDispatch()
    
    useEffect(() => {
        (async() => {
            try {
                const res = await axiosInstance.get("/api/auth/get-me")
                dispatch(addUser(res?.data?.userDetail))
            } catch (err) {
                dispatch(removeUser())
                throw err
            }
        })()
    }, [])

    const router = createBrowserRouter([
        {
            path: "/",
            element: <Public />,
            children: [
                {
                    path: "",
                    element: <AuthLayout />,
                    children: [
                        {
                            path: "",
                            element: <Login />
                        },
                        {
                            path: "/register",
                            element: <Register />
                        }
                    ]
                }

            ]
        },
        {
            path: "/home",
            element: <Private />,
            children: [
                {
                    path: "",
                    element: <MainLayout />,
                    children: [
                        {
                            path: "",
                            element: <Home />
                        }
                    ]
                }
            ]
        }
    ])

  return <RouterProvider router={router} />
}

export default AppRoutes;
