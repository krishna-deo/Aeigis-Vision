import React from 'react'

const Login = () => {
  return (
    <div className='h-screen w-screen flex items-center justify-center bg-green-200 '>
      <div className='h-3/4 w-1/3 bg-white flex flex-col items-center justify-center p-5 gap-5 shadow-2xl rounded-lg'>
        <h1 className=''>Login your account</h1>
        <input onChange={(e)=> setEmail(e.target.value)} className='bg-white w-9/10 p-2 border-2 border-gray-500 rounded-lg' type='email' placeholder='Email' />
        <input onchange={(e)=> setPassword(e.target.value)} className='bg-white w-9/10 p-2 border-2 border-gray-500 rounded-lg' type='password' placeholder='Password'/>
        <button onClick={handleLogin} className='bg-green-500 w-9/10 p-2 rounded-lg cursor-pointer'>Login</button>
        <p>Don't have an account? <a href='/signup'>Signup</a></p>
      </div>
    </div>
  )
}

export default Login