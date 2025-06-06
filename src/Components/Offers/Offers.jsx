import React from 'react'
import './Offers.css'
import Exclusive from '../../assets/offerImg.jpg'; 
const Offers = () => {
  return (
    <div className='offer'>
        <div className="offer-content">
            <h1>Special Offers</h1>
            <p>Get the best deals on our exclusive products. Limited time only!</p>
            <button className='offer-button'>Shop Now</button>
        </div>
        <div className="offer-img">
            <img src={Exclusive} alt="Special Offer" />
        </div>
    </div>
  )
}

export default Offers