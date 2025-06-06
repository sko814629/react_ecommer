import React from 'react'
import './BredCrums.css'
import { FiArrowRight } from 'react-icons/fi';
const BredCrums = (props) => {
    const{product} = props;
  return (
    <div className='Bredcrums'>
    Home  <FiArrowRight size={24} color="black" /> Shop  <FiArrowRight size={24} color="black" /> Men <FiArrowRight size={24} color="black" />Women  <FiArrowRight size={24} color="black" /> Kids  <FiArrowRight size={24} color="black" />
   
    
    </div>
  )
}

export default BredCrums