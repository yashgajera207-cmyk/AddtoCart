import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./redux/slice";
import { removeItem } from "./redux/slice";
import { fetchProducts } from "./redux/Productslice";
import  cartselector  from  "./AddToCart";

const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  const productSelector = useSelector((state) => state.products.items);
  console.log(productSelector);

   const cartselector = useSelector((state) => state.cart.items);
    console.log(cartselector.length)
  return (
    <div className="products">
      {productSelector.length &&
        productSelector.map((item) => (
          <div className="card"  key={item.id}>
            <img src={item.thumbnail} />
            <div className="content">
              <div classname="title">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <div classname="price">
                  <h2>{item.price}</h2>
                 {
                  cartselector.find(cartItem => cartItem.id === item.id) ? (
                  <button className="remove" onClick={() => dispatch(removeItem(item))}>
                      Remove From Cart
                    </button>
                   ) : (
                <button onClick={() => dispatch(addItem(item))}>
                     Add to Cart
                  </button>
                    )
                  }             
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Product;
