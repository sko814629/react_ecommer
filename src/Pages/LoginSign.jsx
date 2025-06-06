import React from 'react';
import '../Css/LoginSign.css';
const LoginSign =() =>{
  
    return (
   <div className='login'>
    <div className="logicontent">
        <h1>Sign up</h1>
        <div className="login-field">
            <input type="text" name="" id="" placeholder='your name'/>
            <input type="email" name="" id="" placeholder='Enter You Email'/>
            <input type="password" name="" id=""  placeholder='password'/>
            <button>continue</button>
            <p className="login-term">
                Already have an account? <span>Login</span>
            </p>
            <div className="login-agree">
                <input type="checkbox" name="" id="" />
                <p>By Conting i agree to tuhe term condition</p>
            </div>
        </div>
    </div>
   </div>
    )
}

export default LoginSign;

