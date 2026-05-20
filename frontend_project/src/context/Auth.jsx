import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { createContext } from 'react'

export const UserContext = createContext();

const Auth = ({children}) => {
    const [user,setUser]=useState(null)
    const [token,setToken]=useState(localStorage.getItem("token"))
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
       
     const fetchUser = async()=>{
        const getToken = localStorage.getItem("token")
        if(!getToken){
            setLoading(false)
            return
        }

        try {
            const res = await axios.get("http://localhost:4500/api/blog/user/me",
                {
                    headers:{
                        Authorization:`Bearer ${getToken}`
                    }
                }
            )
            setUser(res.data)
            setToken(getToken)
        } catch (error) {
            setUser(null)
            setToken(null)
            console.log(error)
            localStorage.removeItem("token")
        }
        finally{
            setLoading(false)
        }
     }

     fetchUser()
    

    },[])

    const login = (data)=>{
       setUser(data.user)
       setToken(data.token)
       localStorage.setItem("token",data.token)
    }
    const logout = ()=>{
        setUser(null)
        setToken(null)
        localStorage.removeItem("token")
    }

    return (
        <UserContext.Provider value={{user,loading,login,logout}}>
            {children}
        </UserContext.Provider>
    )
 
}

export default Auth