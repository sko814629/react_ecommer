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
    //  {
    //       id: 7,
    //       name: "Men's Casual Shirt",
    //       old_price: 1999,
    //       new_price: 1499,
    //       category: "Men",
    //       image: p9 ,
    //     },
    //     {
    //       id: 8,
    //       name: "Women's Anarkali Kurta",
    //       old_price: 2499,
    //       new_price: 1799,
    //       category: "Women",
    //       image: p7 ,
    //     },
    //     {
    //       id: 9,
    //       name: "Boys' T-Shirt",
    //       old_price: 899,
    //       new_price: 699,
    //       category: "Kids",
    //       image: "https://images.unsplash.com/photo-1585386959984-a41552262d41?auto=format&fit=crop&w=600&q=80"
    //     },
    //     {
    //       id: 10,
    //       name: "Men's Formal Trousers",
    //       old_price: 2299,
    //       new_price: 1899,
    //       category: "Men",
    //       image: "https://images.unsplash.com/photo-1592878851074-e3f181b87058?auto=format&fit=crop&w=600&q=80"
    //     },
    //     {
    //       id: 11,
    //       name: "Women's Palazzo Pants",
    //       old_price: 1599,
    //       new_price: 1299,
    //       category: "Women",
    //       image: p8 ,
    //     },
    //     {
    //       id: 12,
    //       name: "Girls' Party Dress",
    //       old_price: 1999,
    //       new_price: 1499,
    //       category: "Kids",
    //       image: "https://images.unsplash.com/photo-1603252109303-2751441df6a1?auto=format&fit=crop&w=600&q=80"
    //     }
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