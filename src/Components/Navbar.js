import React from 'react';
import './Navbar.css';

function Navbar(){
  return(
     <nav className="navbar">
        <div className="title">Lebanon Hotels</div>

        <ul className="menu">
            <li>Home</li>
            <li>About</li>
            <li>Login</li>
        </ul>
        
     </nav>
  );
}

export default Navbar;