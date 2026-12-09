import { LogOut, Settings, User } from 'lucide-react'
import React from 'react'

const NavDropdown = () => {
  return (
    <div className='w-48 absolute right-0 top-full mt-3 z-10 bg-white rounded-xl p-2 shadow-lg'>
      <h1 className='font-medium'>Admin Account</h1>
      <p className='text-xs text-gray-500'>Store administrator</p>
      <hr className='my-3 text-gray-300' />
      <ul>
        <li className='flex items-center gap-2 text-sm text-gray-500  hover:bg-gray-100 py-2'><User size={15} /><a href='/user'>My profile</a></li>
        <li className='flex items-center gap-2 text-sm text-gray-500 my-2 hover:bg-gray-100 py-2'><Settings size={15}/> <a href='/settings'>settings</a></li>
    </ul>
       
        <button className='flex items-center gap-2 text-red-400 text-sm cursor-pointer hover:bg-red-50 rounded-md border-t-1 w-full border-t-gray-300 mt-5 pt-5'><LogOut size={15} />Logout</button>
          
      
    </div>
  )
}

export default NavDropdown