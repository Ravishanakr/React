import React from "react";
import "./Product.css";
import { Link, Outlet } from "react-router-dom";

function Products() {
  return (
    <div style={{ color: "blue", padding: "50px" }}>
      <h2 style={{ textAlign: "center" }}>Product component</h2>

      <div className="productsConainer">
        <div className="linksContainer">
          <Link to="electronics">Electronics</Link>
          <Link to="jewelery">Jewelery</Link>
          <Link to="">Mens Clothing</Link>
          <Link to="">Women</Link>
        </div>
        <div className="componentContainer">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Products;
