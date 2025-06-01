import React, { useState } from 'react' ;
import './Navbar.css';
import Logo from "../../assets/logo-.png";
import Cart from "../../assets/shopping-cart.png"
const Navbar =() =>{
    const [menu , setmenu]= useState('home');
    return (
       <div className='navbar'>
<div className="nav-logo">
    <img src={Logo} alt="logo-img" />
</div>
<ul className='nav-menu'>
    <li onClick={()=>{setmenu("home")}}>Home {menu=== "home" ? <hr/>: <><>  </></>}</li>
    <li  onClick={()=>{setmenu("men")}}>Men {menu=== "men" ? <hr/>: <><>  </></>} </li>
    <li  onClick={()=>{setmenu("women")}}>Women {menu=== "women" ? <hr/>: <><>  </></>}</li>
    <li  onClick={()=>{setmenu("kids")}}>Kids {menu=== "kids" ? <hr/>: <><>  </></>}</li>
    
</ul>
<div className="nav-login-cart">
    <button>Login</button>
    <img src={Cart} alt="shoping-cart"  height="50px"/>
    <div className="nav-cart-count">
        0
    </div>
    
</div>
       </div> 
    )
}

export default Navbar

