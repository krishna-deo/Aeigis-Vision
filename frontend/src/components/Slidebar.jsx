import React from 'react'

const Slidebar = () => {
  return (
    <div className='h-screen p-5 text-white bg-gray-800'>
        <h1 className='text-xl font-bold mb-6'>Menu</h1>
        <ul className='space y-5'>
            <li className='hover:text-gray-300 cursor-pointer list-none'>Dashboard</li>
            <li className='hover:text-gray-300 cursor-pointer list-none'>Code Review</li>
            <li className='hover:text-gray-300 cursor-pointer list-none'>Vulnerability</li>
        </ul>
    </div>
  )
}

export default Slidebar