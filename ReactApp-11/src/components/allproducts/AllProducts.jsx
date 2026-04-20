import axios from "axios";
import "./AllProducts.css";
import Card from "./card/Card";
import { useState } from "react";

function AllProducts() {
  let [allproducts, setAllProducts] = useState([]);
  const getProducts = () => {
    var promiseObject = axios.get("https://fakestoreapi.com/products");
    promiseObject
      .then((res) => {
        console.log("then");
        console.log(res.data);
        setAllProducts(res.data);
      })
      .catch((error) => {
        console.log("error");
      });
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>All Products</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facere,
        distinctio laudantium odit impedit labore nihil unde minus omnis sed
        asperiores, magnam optio nisi, eligendi tempore nesciunt aliquam alias
        ad sunt? Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        Corporis nihil tenetur eos nesciunt odit nisi qui tempore possimus omnis
        voluptatem voluptatum ratione recusandae, quibusdam magni nam asperiores
        explicabo quod debitis.
      </p>
      <button onClick={getProducts}>Get Products</button>

      <div className="allProductsData">
        {allproducts.map(function (element, index) {
          return (
            <Card
              image={element.image}
              title={element.title}
              price={element.price}
            />
          );
        })}
      </div>
    </div>
  );
}
export default AllProducts;
