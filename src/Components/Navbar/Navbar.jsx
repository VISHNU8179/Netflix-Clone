import React, { useEffect, useRef } from 'react'
import './Navbar.css';
import { Search, Bell,Triangle, UserPen } from 'lucide-react';
import { logout } from '../../firebase';
const Navbar = () => {

  const navRef = useRef();
  
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY >= 80){
        navRef.current.classList.add('nav-dark')
      }
      else{
        navRef.current.classList.remove('nav-dark')
      }
    })
  },[]);

  return (
    
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        <img src="https://wallpapers.com/images/featured/netflix-logo-png-fqwt81hprrz7xsfg.jpg" alt="Netflix Logo" />
        <ul>
          <li>Home</li>
          <li>TV Show</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      <div className="navbar-right">
        {/* <img src={<Search />} alt="Search Icon" className='icons'/> */}
        <Search className='icons'/>
        <p>Children</p>
        <Bell className='icons'/>
        <div className="navbar-profile">
          <UserPen className='profile'/>
          <Triangle />

          <div className="dropdown">
            <p onClick={()=>{logout()}}>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar