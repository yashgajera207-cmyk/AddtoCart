import React from "react";
import { Link } from "react-router-dom";
import AddToCart from "./AddToCart";

const NavBar = () => {
  return (
    <nav>
      <h2>🛍️ MyShop</h2>

      <div className="menu">
        <Link to="/">Home</Link>
        <Link to="/product">Product</Link>
        
      </div>
      
      
      <AddToCart />
    </nav>
  );
};

export default NavBar;
