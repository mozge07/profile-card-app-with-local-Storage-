import React from 'react'

const Button = (props) => {
  return (
    <div>
      <button className='bg-blue-500 text-white px-4 py-2 mx-9 my-5 rounded w-[90%]'>{props.text}</button>
    </div>
  )
}

export default Button
