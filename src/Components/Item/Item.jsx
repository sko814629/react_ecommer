import React from 'react'
import './Item.css'
import { Link } from 'react-router-dom'
const Item = (props) => {
  return (
    <div className='item'>
      {/* <Link to={"/product/${props.id}"}><img src={props.image} className='item-img' alt="item-img" /> </Link>   */}
       {/* <Link to={"/product/${props.id}"}><img src={props.image} className='item-img' alt="item-img" /> </Link>   */}
       <Link to={`/product/${props.id}`}>
  <img src={props.image} className='item-img' alt="item-img" />
</Link>

        <p>{props.name}</p>
        <div className='price-container'>
            <span className='price-new-label'>${props.new_price}</span> 
            <span className='price-old-label'>${props.old_price}</span> 
        </div>
        <button className='add-to-cart'>Add to Cart</button>
        <button className='buy-now'>Buy Now</button>
    </div>
    
  )
}

export default Item