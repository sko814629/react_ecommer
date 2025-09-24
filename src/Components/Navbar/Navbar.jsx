import React, { useState } from 'react' ;
import './Navbar.css';
import Logo from "../../assets/logo-.png";
import Cart from "../../assets/shopping-cart.png"
import { Link } from 'react-router-dom';
const Navbar =() =>{
    const [menu , setmenu]= useState('home');
    return (
       <div className='navbar'>
<div className="nav-logo">
    <img src={Logo} alt="logo-img" />
</div>
<ul className='nav-menu'>
    <li onClick={()=>{setmenu("home")}}> <Link  to="/" style={{textDecoration:"none" , color:"#626262" }}>Home </Link> {menu=== "home" ? <hr/>: <><>  </></>}</li>
    <li  onClick={()=>{setmenu("men")}}><Link to="/men"  style={{textDecoration:"none" ,color:"#626262"  }}>Men </Link> {menu=== "men" ? <hr/>: <><>  </></>} </li>
    <li  onClick={()=>{setmenu("women")}}><Link to="/women"  style={{textDecoration:"none",color:"#626262" }}>WoMen </Link>  {menu=== "women" ? <hr/>: <><>  </></>}</li>
    <li  onClick={()=>{setmenu("kids")}}><Link to="/kids"  style={{textDecoration:"none" , color:"#626262" }}>Kids </Link>  {menu=== "kids" ? <hr/>: <><>  </></>}</li>
    
</ul>
<div className="nav-login-cart">
  <Link to="/login" > <button>Login</button> </Link> 
  <Link to="/cart" className='cart-box' >
    <img src={Cart} alt="shoping-cart"  height="50px"/>
    </Link>
    <div className="nav-cart-count">
        0
    </div>
   
    
</div>
       </div> 
    )
}

export default Navbar

