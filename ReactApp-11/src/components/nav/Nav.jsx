import React from "react";
import "./Nav.css";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <div className="nav">
      <div className="nav2">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/counter">Counter</Link>
        <Link to="/imagecomp">ImgComponent</Link>
        <Link to="/allproducts">All Products</Link>
        <Link to="/usernames">UserNames</Link>
      </div>
    </div>
  );
}

export default Nav;
