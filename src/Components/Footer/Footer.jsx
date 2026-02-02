import React from 'react'
import './Footer.css';
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAugcAZrxg76nDThq31UAhzIHJStsjcgri2GdIWVzEuQ&s&ec=121507586" alt="Youtube Icon" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL9BVJhiiJTCX3jJN1NqPl_wncCsmw0BwR6ZXpKp7BWQ&s&ec=121507586" alt="Twitter Icon" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyz1_e3hkwVETUxB98R7sKcKstlQeI0qakiCFbeMbKSg&s&ec=121507586" alt="Instagran Icon" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTExT90ErBPEICYuWb8aC3pGBxBeVRFAqjV1rYSBq7QYA&s&ec=121507586" alt="Facebook Icon" />
      </div>

      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Carss</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Prefernence</li>
        <li>Corporate Inforamtion</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'>@ 1997-2027 Netflix, Inc.</p>
    </div>
  )
}

export default Footer
