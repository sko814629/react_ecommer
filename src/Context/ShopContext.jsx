import React , {createContext} from 'react'
import P1 from '../assets/p1.webp'
import p2 from '../assets/p2.jpg' 
import p7 from "../assets/p7.jpg";
import p8 from "../assets/p8.jpg";  
import p9 from "../assets/p9.webp";  
import p10 from "../assets/p10.jpg";
import p11 from "../assets/p11.jpg";
import p12 from "../assets/p12.jpg";
import p13 from "../assets/p13.jpg";
// Step 1
export const ShopContext = createContext(null);
const allProducts = [
  {
    id: 1,
    name: "Men's Casual Shirt",
    old_price: 1999,
    new_price: 1499,
    category: "Men",
    image: p9
  },
  {
    id: 2,
    name: "Women's Anarkali Kurta",
    old_price: 2499,
    new_price: 1799,
    category: "Women",
image : p7  },
  {
    id: 3,
    name: "Boys' T-Shirt",
    old_price: 899,
    new_price: 699,
    category: "Kids",
image :p13  },
  {
    id: 4,
    name: "Men's Formal Trousers",
    old_price: 2299,
    new_price: 1899,
    category: "Men",
image :p10  },
  {
    id: 5,
    name: "Women's Palazzo Pants",
    old_price: 1599,
    new_price: 1299,
    category: "Women",
    image: P1,
  },
  {
    id: 6,
    name: "Girls' Party Dress",
    old_price: 1999,
    new_price: 1499,
    category: "Kids",
image: p11  }
];


const ShopContextProvider = (props) =>{
   const contextValue ={allProducts};
    return (
        <ShopContext.Provider value={contextValue}>
          {props.children}
        </ShopContext.Provider>
    );
}
export default ShopContextProvider;