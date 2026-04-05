import {Link} from "react-router-dom";
import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";


export default function Login() {
 const [form, setForm] = useState({username:"", password:""})
 const [errors, setErrors] = useState({username:"", password:""})
 const handlerSubmit=((e) =>{
  e.preventDefault();
  
  let isValid=true;
  
  if(form.username.trim() === ""){
    setErrors(prev => ({...prev, username:"Please enter your username"}))
    isValid=false;
  }
  if(form.password.length < 6){
    setErrors(prev => ({...prev, password:"Must not be less than 6 characters"}))
    isValid=false;
  }
  if(isValid){
    alert("Login Successful!!!!!!")
    setForm({username:"", password:""})
    setErrors({username:"", password:""})
  }
})

  return (
    <div className="login-container" style={{textAlign:"center"}}>
      <form onSubmit={handlerSubmit}>
      <h1>User Login</h1>
      
        <Input type="text" value={form.username} placeholder="Enter Username" id="username" onChange={e => setForm({...form, username: (e.target.value)})}/>
        <p style={{color:"red"}}>{errors.username}</p>
      
      
        <Input type="password" id="pwd" value={form.password}placeholder="Enter password" onChange={e => setForm({...form, password: (e.target.value)})}/>
      <p style={{color:"red"}}>{errors.password}</p>
      <Button text="Login"/>
      <p>Don't have an account? </p> 
      <Link to="/Signup">Sign Up</Link>
      </form>
    </div>
  );
}