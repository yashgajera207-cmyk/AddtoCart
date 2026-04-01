import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AddToCart = () => {
  console.log("test");
  const cartselector = useSelector((state) => state.cart.items);
  console.log(cartselector.length);
  return (
    <div className="cart">
      <Link to="/cart">
        🛒 <span>{cartselector.length ? cartselector.length : 0}</span>
      </Link>
    </div>
  );
};

export default AddToCart;
