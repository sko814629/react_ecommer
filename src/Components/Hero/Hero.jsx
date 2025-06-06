import React from 'react';
import './Hero.css';
import heroimg from '../../assets/Hero_img.png'; 
const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-content">
            <h1>Welcome to Our Shop</h1>
            <p>Discover the latest trends in fashion and accessories.</p>
            <button className='shop-now'>Shop Now</button>
        </div>
        <div className="hero-image">
            <img src={heroimg} alt="Hero" />
        </div>
    </div>
  )
}

export default Hero