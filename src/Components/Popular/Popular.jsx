import React from 'react';
import './popular.css';
import Item from '../Item/Item';
import P1 from '../../Assets/p1.webp';

import P2 from '../../Assets/p2.jpg';  
import P3 from '../../Assets/p3.webp';  
import p7 from "../../Assets/p7.jpg";
import p8 from "../../Assets/p8.jpg";  
import p9 from "../../Assets/p9.webp";
const products = [
    {
      id: 1,
      name: "Women's Floral Dress",
      img: P1,
      newPrice: 1499,
      oldPrice: 1999,
    },
    {
      id: 2,
      name: "Women's Hoodie",
      img: P2,
      newPrice: 1299,
      oldPrice: 1799,
    },
    {
      id: 3,
      name: "Women's Kurti",
      img: P3,
      newPrice: 999,
      oldPrice: 1499,
    },
    {
      id: 4,
      name: "Women's Hoodie",
      img: P2,
      newPrice: 1299,
      oldPrice: 1799,
    },
    
  ];
const Popular = () => {
  return (
    <div className='popular'>
        <h1>POPULAR IN WOMEN</h1>
        <hr />
        <div className='popular-items'>
            {products.map((item , i) =>{
return <Item key={i} image={item.img} name={item.name} new_price={item.newPrice} old_price={item.oldPrice} />
            }) }

            
        </div>
    </div>
  )
}

export default Popular