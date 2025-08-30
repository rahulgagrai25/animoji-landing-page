import React from 'react'


function NavBar() {
  return (
    <nav className="navbar sticky top-0 w-[80%] h-[60px] ml-40 
  bg-gradient-to-r from-purple-500 via-red-500 to-pink-500 
  hover:from-yellow-500 via-red-500 hover:to-indigo-600
  transition-colors duration-700 ease-in-out
  flex items-center justify-between rounded-[50px] px-6">

  {/* Left Menu */}
  <ul className="links flex gap-10 text-white ml-8">
    <li><a href="">Home</a></li>
    <li><a href="">Products</a></li>
    <li><a href="">Store</a></li>
  </ul>

  {/* Center Logo */}
  <img 
    src="/logo2.png" 
    alt="Logo" 
    className="company-logo h-10 hover:scale-170 transition duration-300 ease-in-out absolute left-1/2 transform -translate-x-1/2" 
  />

  <ul className="flex gap-5 text-white font-medium">
    <li><a href=""><img className='emojis' src="https://emojigraph.org/media/apple/unicorn_1f984.png" alt="" /></a></li>
    <li><a href=""><img className='emojis' src="https://emojigraph.org/media/apple/smiling-face-with-heart-eyes_1f60d.png" alt="" /></a></li>
    <li><a href=""><img className='emojis' src="https://emojigraph.org/media/apple/robot_1f916.png" alt="" /></a></li>
  </ul>
</nav>
  )
}

export default NavBar
