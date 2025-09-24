import React from 'react'
import './BredCrums.css'
import { FiArrowRight } from 'react-icons/fi';
const BredCrums = (props) => {
    const{product} = props;
  return (
    <div className='Bredcrums'>
    Home  <FiArrowRight size={18} color="black" /> Shop  <FiArrowRight size={18} color="black" /> {product.category} <FiArrowRight size={18} color="black" />{product.name}  <FiArrowRight size={24} color="black" /> 
   
    
    </div>
  )
}

export default BredCrums