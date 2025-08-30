import { headers } from 'next/headers'
import React from 'react'

function Header() {
  return (
    <header className='h-[35px] w-full pl-[50px] bg-black flex items-center text-white justify-end'>
        <span className='flex font-medium'>Work it! Rahul.<img className='h-4 mt-1.5' src="https://em-content.zobj.net/source/apple/419/red-heart_2764-fe0f.png" alt="" /></span>
        
    </header>
  )
}

export default Header
