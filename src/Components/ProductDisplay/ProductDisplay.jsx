import React from 'react'
import { FaStar } from "react-icons/fa6";
import { FaStarHalfAlt } from "react-icons/fa";
import './ProductDisplay.css'
// const ProductDisplay = (props) => {
//   const { product } = props;
//   return (
//     <div className='productdisplay'> 
//     <div className="product-left">
// <div className="product-img-list">
//   {/* <img src={product.image} alt="" /> */}
//   <h1>{product.name}</h1>

// </div>
//     </div>
//     <div className="product-right">

//     </div>

//     </div>
//   )
// }
const ProductDisplay = ({ product }) => {
  return (
    <div className='productdisplay'>
      <div className="product-left">
        <div className="product-img-list">
          <img src={product.image} alt={product.name} style={{ height: "150px" }} />

          <img src={product.image} alt={product.name} style={{ height: "150px" }} />


          <img src={product.image} alt={product.name} style={{ height: "150px" }} />

        </div>
        <div className="product-img-main">
          <img src={product.image} alt={product.name} style={{ height: "500px" }} />
        </div>
      </div>
      <div className="product-right">
        <h1>{product.name}</h1>
        <div className="product-rating-star">
          <FaStar style={{ color: "#FFD700" }} /><FaStar style={{ color: "#FFD700" }} />
          <FaStar style={{ color: "#FFD700" }} /><FaStar style={{ color: "#FFD700" }} /><FaStarHalfAlt style={{ color: "#FFD700" }} />
          <p>(120)</p>
        </div>
        <p><strike>₹{product.old_price}</strike> ₹{product.new_price}</p>

        <div className="product-description">
          <p>description: Elevate your wardrobe with this stylish and comfortable apparel, crafted from high-quality fabric for a perfect fit and all-day comfort. Whether you're dressing up for an event or keeping it casual, this piece adds effortless charm to your look.
</p>
            </div>
             <div className="product-sizes">
        <h1>Selete Size</h1>
         <div className="product-size-options">
          <button className='size-option'>S</button>
          <button className='size-option'>M</button>
          <button className='size-option'>L</button>
          <button className='size-option'>XL</button>
         </div>
      </div>
      <div className="product-btn">
        <button className='add-to-cart'>Add to Cart</button>
        <button className='buy-now'>Buy Now</button>
      </div>
      </div>
     
    </div>
    
  );
};

export default ProductDisplay