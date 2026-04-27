import React from 'react'

const Q1 = () => {
  return (
    <div className='bg-green-700 h-screen w-screen flex items-center justify-between p-10'>
      
      {/* LEFT SIDE (Question + Options) */}
      <div className='text-white w-1/2'>
        <h1 className='text-2xl font-bold mb-4'>
          Display question one
        </h1>

        <ul className='space-y-2'>
          <li className='bg-green-600 p-3 rounded'>Option 1</li>
          <li className='bg-green-600 p-3 rounded'>Option 2</li>
          <li className='bg-green-600 p-3 rounded'>Option 3</li>
          <li className='bg-green-600 p-3 rounded'>Option 4</li>
        </ul>
      </div>

      {/* RIGHT SIDE (Box) */}
      <div className='bg-white h-3/4 w-1/3 rounded-md shadow-md p-6'>
        <p>Inner box content</p>
      </div>

    </div>
  )
}

export default Q1