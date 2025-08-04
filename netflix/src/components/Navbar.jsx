import React from 'react'

export default function Navbar() {
  return (
    <div>
      <div className="main flex justify-around lg:justify-around md:justify-around items-center py-5 px-5 lg:mb-28 md:mb-28 mb-10">

        <div className="left">
            <div className="netflix_logo">
                <img className='lg:w-44 md:w-44 w-28' src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" alt="" />
            </div>
        </div>

        <div className="">
            <div className="main flex items-center">
                <button type='button'
                    className='bg-[#e50815] text-white px-5 py-1.5 rounded-lg font-bold'>
                    Sign in
                </button>
            </div>
        </div>

      </div>
    </div>
  )
}
