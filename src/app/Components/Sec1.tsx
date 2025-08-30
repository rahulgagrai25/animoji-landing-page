import React from 'react'

function Sec1() {
  return (
   <div className="flex h-full w-full">
  {/* Left Section (Text) */}
  <div className="flex flex-col justify-center content-center ml-20 mt-10">
    <h1 className="text-8xl text-white">
      What brings you <br /> here??
    </h1>
    <p className="mt-6 max-w-xl text-lg text-gray-300 relative">
      Animoji lets you express yourself in a whole new way — turning your voice, emotions,
      and personality into fun animated characters. From unicorns to robots, every chat
      becomes more colorful, more personal, and more you.
    </p>
  </div>

  {/* Right Section (Image) */}
  <div>
    <img className="pt-20 pl-20 h-[700px]" src="/elem.png" alt="" />
  </div>
</div>

  )
}

export default Sec1
