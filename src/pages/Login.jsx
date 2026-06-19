import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  let navigate = useNavigate()

  function loginLogic(e){
    e.preventDefault()
    if(email==="rakesh@gmail.com" && password==="123"){
      toast.success("Login Success")
      localStorage.setItem("loggedIn",true)
      navigate("/home")
    }else{
      toast.error("Invalid credentials")
    }
  }
  return (
    <>
      <center><h1>Login Page</h1></center>
      <center>
        <form onSubmit={loginLogic}>
          <input 
          type="text" 
          placeholder='Enter Email' 
          required 
          value={email}
          onChange={(e)=>{setEmail(e.target.value)}}
          /> <br />

          <input 
          type="text" 
          placeholder='Enter password' 
          required 
          value={password}
          onChange={(e)=>{setPassword(e.target.value)}}
          /> <br />
          <button>Login</button>
        </form>
      </center>
    </>
  )
}

export default Login