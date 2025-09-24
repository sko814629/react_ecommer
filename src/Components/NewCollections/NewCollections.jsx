import React from 'react'
import './NewCollections.css'
import Item from '../Item/Item';
import C1 from '../../Assets/c1.jpg';
import C2 from '../../Assets/c2.jpg';
import C3 from '../../assets/c3.jpg';
import C4 from '../../assets/c4.jpg';

const newCollectionData = [
    {
      id: 1,
      name: "Men's Classic T-Shirt",
      newPrice: 19.99,
      oldPrice: 29.99,
      image: C1 ,
    },
    {
      id: 2,
      name: "Women's Denim Jacket",
      newPrice: 49.99,
      oldPrice: 69.99,
      image:  C2 ,
    },
    {
      id: 3,
      name: "Unisex Hoodie - Grey",
      newPrice: 39.99,
      oldPrice: 59.99,
      image: C3,
    },
    {
      id: 4,
      name: "Men's Slim Fit Jeans",
      newPrice: 34.99,
      oldPrice: 49.99,
      image: C4 ,
    },
    {
      id: 5,
      name: "Women's Summer Dress",
      newPrice: 29.99,
      oldPrice: 44.99,
      image: C3,
    },
    {
      id: 6,
      name: "Kids' Casual Hoodie",
      newPrice: 24.99,
      oldPrice: 34.99,
      image: C4
    } ,
    
  ];
  
const NewCollections = () => {
  return (
    <div className='newcollection'>
        <h1>NEW COLLECTIONS</h1>
        <hr />
<div className='newcollection-items'>
    {newCollectionData.map((item ,i) => {
        return <Item key={i} image={item.image} name={item.name} new_price={item.newPrice} old_price={item.oldPrice} />
    })}
</div>
    </div>
  )
}

export default NewCollections