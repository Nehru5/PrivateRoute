import React from 'react'
import { Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const PrivateRoute = (props) => {
  let loggedIn = localStorage.getItem("loggedIn")
  if(loggedIn==="true"){
    return props.children
  }else{
    toast.warn("Login First....")
    return <Navigate to={"/"}/>
  }
}
export default PrivateRoute