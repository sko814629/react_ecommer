import React from 'react'
import './Footer.css'
import Logo from '../../Assets/logo-.png'
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
const Footer = () => {
  return (<div>
    <div className='footer'>
        <div className="footer-logo">
        <img src={Logo} alt="footer-logo" />
        </div>
        <ul>
            <li>About</li>
            <li>Products</li>
            <li>office</li>
            <li>Company</li>
            <li>Contact</li>
        </ul>
        <div className="footer-socail-icon">
            <div className="footer-icon">
            <FaFacebookF />
            </div>
            <div className="footer-icon">
              <FaInstagram />  
            </div>
            <div className="footer-icon">
              <FaTwitter />  
            </div>
        </div>
       

    </div>
    <div className="footer-copywrite">
    <p>© {new Date().getFullYear()} YourCompany. All rights reserved.</p>
    </div>
    </div>
  )
}

export default Footer