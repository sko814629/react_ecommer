import React from 'react'
import './ProductDisplay'
// import Product from '../../Pages/Product'
const ProductDisplay = (props) => {
  const { product } = props;
  console.log("Product in ProductDisplay:", product);


  return (
    <div className='productdisplay'>
        <div className='productdisplay-left'>
          <div className="productdisplay-list-img">
        
         {/* <img src={product.image} alt="" />
        <img src={product.image} alt="" />   */}
      
          </div>
          <div className="productdispaly-main-img">
            {/* <img src={product.image} alt="" /> */}
          </div>
        
    
        </div>
        <div className="productdisplay-right">
       

        </div>
      

    </div>
  );
}
//
export default ProductDisplay