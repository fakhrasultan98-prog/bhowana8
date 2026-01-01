import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <Link href="/" className='text-green-500 p-8'>Home</Link>
      <Link href="/profile" className='text-green-500 p-8'>Profile</Link>
      <Link href="/stats" className='text-green-500 p-8'>Stats</Link>
    </div>
  )
}

export default Navbar
