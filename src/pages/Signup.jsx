import {Link} from "react-router-dom";
import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
export default function Signup() {
  const [form, setForm] = useState({firstname:"", lastname:"", email:"", pwd:"", cpwd:""})
  const [errors, setErrors] = useState({firstname:"", lastname:"", email:"", pwd:"", cpwd:""})

  const handlerSubmit = e =>{
   e.preventDefault();
   let isValid = true;

   if(form.firstname.trim()===""){
    setErrors(prev => ({...prev, firstname:"Enter Firstname"}))
    isValid=false;
   }
   if(form.lastname.trim()===""){
    setErrors(prev =>({...prev, lastname:"Enter Lastname"}))
    isValid=false;
   }
   if(!form.email.includes("@")|| !form.email.includes(".")){
    setErrors(prev =>({...prev, email:"Must contain @"}))
    isValid=false;
   }
   if(form.pwd.length < 6){
    setErrors(prev => ({...prev, pwd:"Must be atleast 6 characters"}))
    isValid=false;
   }
   if(form.pwd !== form.cpwd){
    setErrors(prev => ({...prev, cpwd:"Password doesn't match"}))
    isValid=false;
   }
   if(isValid){
    alert("Account has created. Please Login to continue.")
    setForm({firstname:"", lastname:"", email:"", pwd:"", cpwd:""});
    setErrors({firstname:"", lastname:"", email:"", pwd:"", cpwd:""});
   }
  }

  return (
    <div className="signup-container">
      <form onSubmit={handlerSubmit}>
      <h1>Create your account</h1>
      <label htmlFor="fname">Firstname</label>
      <Input type="text" value={form.firstname} placeholder="Enter Firstname" onChange={e => setForm({...form, firstname: (e.target.value)})}/>
      <p style={{color:"red"}}>{errors.firstname}</p>
      <label htmlFor="lname">Lastname</label>
      <Input type="text" value={form.lastname} placeholder="Enter Lastname" onChange={e => setForm({...form, lastname: (e.target.value)})}/>
      <p style={{color:"red"}}>{errors.lastname}</p>
      <label htmlFor="email">Email</label>
      <Input type="email" value={form.email} placeholder="Enter Email" onChange={e => setForm({...form, email: (e.target.value)})}/>
      <p style={{color:"red"}}>{errors.email}</p>
      <label htmlFor="pwd">Create Password</label>
      <Input type="password" value={form.pwd} placeholder="Create password" onChange={e => setForm({...form, pwd: (e.target.value)})}/>
      <p style={{color:"red"}}>{errors.pwd}</p>
      <label htmlFor="c-pwd">Confirm Password</label>
      <Input type="password" value={form.cpwd} placeholder="Confirm password" onChange={e => setForm({...form, cpwd: (e.target.value)})}/>
      <p style={{color:"red"}}>{errors.cpwd}</p>
      <Button type="submit" text="Sign Up"/>
      <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}