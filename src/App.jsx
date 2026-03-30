import React from "react";
import NavBar from "./NavBar";
import Home from "./Home";
import Product from "./Product";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CartList from "./CartList";

const App = () => {
  return (
    <BrowserRouter>
      <NavBar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
         <Route path="/cart" element={<CartList />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;