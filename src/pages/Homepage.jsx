import React from 'react'
import { useNavigate } from 'react-router-dom'
const Homepage = () => {
  let navigate = useNavigate()
  return (
    <>
      <center><h1>Welcome to Home page</h1></center>
      <button onClick={()=>{
        localStorage.clear()
        navigate("/")
        }}>Logout</button>
    </>
  )
}

export default Homepage