import React from 'react'
import { RiNotification2Fill } from '@remixicon/react';
const Header = () => {
  return (
    <div>
      <div>
        <h1>RemoteFind</h1>
        <ul>
            <li><a href="FIND JOB">Home</a></li>
            <li><a href="UPLOAD JOB">About</a></li>
            <li><a href="ABOUT">Contact</a></li>
            <li><RiNotification2Fill /></li>
            <button className='btn'>Sign In</button>
        </ul>
      </div>
    </div>
  )
}

export default Header;
