import React from 'react'
import TopNav from './TopNav'
import SubNav from './Subnav'

const Navbar = () => {
  return (
    <div className='sticky top-0 z-50'>
        <TopNav/>
        <SubNav/>
    </div>
  )
}

export default Navbar