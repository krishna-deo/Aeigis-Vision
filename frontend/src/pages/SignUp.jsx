import React from 'react'
import { useState } from 'react'
import axios from "axios"
import { Navigate, useNavigate } from 'react-router-dom'
const SignUp = () => {
    const [name,setName]=useState("")
    const [email, setEmail]= useState("")
    const [password,setPassword]= useState("")

    const navigate = useNavigate();

    const handleSignup= async(e)=>{


        e.preventDefault();

        try{
            axios.post("http://localhost:3000/api/account-create", {
            name,
            email,
            password
        })
            navigate('/dashboard');
        }catch(err) {
            console.log(err);
            alert("Error found")
        };
    }

  return (
    <div className='h-screen w-screen flex flex-col items-center justify-center bg-green-200 '>
      <div className='h-3/4 w-1/3 bg-white flex flex-col items-center justify-center p-5 gap-10 shadow-2xl rounded-lg'>
        <h1>SignUp</h1>
        <form onSubmit={handleSignup} className='h-1/3 w-full flex flex-col items-center justify-center gap-5'>
        <input onChange={(e)=>setName(e.target.value)} className='bg-white w-9/10 p-2 border-2 border-gray-500 rounded-lg' type='text' placeholder='Full Name'></input>
        <input onChange={(e)=> setEmail(e.target.value)} className='bg-white w-9/10 p-2 border-2 border-gray-500 rounded-lg' type='email' placeholder='Email'></input>
        <input onChange={(e)=> setPassword(e.target.value)} className='bg-white w-9/10 p-2 border-2 border-gray-500 rounded-lg' type='password'placeholder='Password'></input>
        <button className='bg-green-500 w-9/10 p-2 rounded-lg cursor-pointer'>Sign Up</button>
        </form>
      </div>
    </div>
  )
}

export default SignUp