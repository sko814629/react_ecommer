import React from 'react'
import '../Css/ShopCategory.css'
import { useContext } from 'react'
import { FaChevronDown } from 'react-icons/fa';
import { ShopContext } from '../Context/ShopContext.jsx'
import Item from '../Components/Item/Item';
export const ShopCategory = (props) => {
  const {allProducts} = useContext(ShopContext);

  return (
    <div className='shopcategory'><img src={props.banner} className='banner-img' alt="banner" />
    <div className="shopcategoryindex">
      <p>
        <span>Showing 1-12</span> out of 36 product
      </p>
      <div className="shopcategory-sort">
        Sort by  <button>
    Options <FaChevronDown />
  </button>
      </div>
    </div>
    <div className="shopcategory-products">
      {allProducts.map((item , i)=>{
        if(props.category === item.category){
          return <Item key={i}
          id={item.id}  name ={item.name}
          old_price={item.old_price}  
          new_price={item.new_price}
          image={item.image} category={item.category} />
          
        }
        else{
          return null;
        }
      })}
    </div>
    <div className="shopcategory-lodemore">
      Explore More
    </div>
    </div>
  )
}
