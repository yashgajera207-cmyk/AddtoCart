import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./redux/slice";
const CartList = () => {
  const dispatch = useDispatch();
  const cartselector = useSelector((state) => state.cart.items);
  console.log(cartselector);
  const managequantity = (id, q) => {
    dispatch(updateQuantity({ id, quantity: Number(q) }));
  };
  const handleremove = (id) => {
    dispatch(removeItem({ id }));
  };
  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart Items</h2>
        <span>{cartselector.length} Items</span>
      </div>
      {cartselector.length > 0
        ? cartselector.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-info"></div>
              <img src={item.thumbnail} />
              <div className="items-details">
                <h4>{item.title}</h4>
                <p>{item.brand}</p>
              </div>
              <div className="item-actions">
                <div style={{ display: "flex" }}>
                  <input
                    value={item.quantity || 1}
                    onChange={(e) => managequantity(item.id, e.target.value)}
                    type="number"
                  />
                  <div>
                    <span className="price">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleremove(item.id)}
                      className="remove"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        : null}
      <div className="cart-footer">
        Total :
        {cartselector
          .reduce((sum, item) => sum + item.price * item.quantity, 0)
          .toFixed(2)}
      </div>
    </div>
  );
};

export default CartList;
