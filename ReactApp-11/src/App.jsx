import Counter from "./components/counter/Counter";
import ImageCompo from "./components/imgcomponent/ImageCompo";
import Product from "./components/product/Product";
import Home from "./components/home/Home";
import Nav from "./components/nav/Nav";
import Electronics from "./components/product/categories/electronics/Electronics";
import Jewelery from "./components/product/categories/jewelery/Jewelery";
import PageNotFound from "./components/pagenotfound/PageNotFound";
import AllProducts from "./components/allproducts/AllProducts";
import UserNames from "./components/user-names/UserNames";
import "./App.css";
//import A from "./components/parent-child/A";
import { Route, Routes } from "react-router-dom";

import A from "./components/context-api/A";

import Homecontext from "./components/context-api/Homecontextt";
import Timerr from "./components/timer/Timerr";
import RefDom from "./components/ref/RefDom";
import UseReducer from "./components/reducer/UseReducer";
import Display from "./redux/components/Display";
import Name from "./redux/components/Name";

function App() {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>App component</h2>
      <Nav />

      <Name />
      <hr></hr>

      <Display />

      {/* <Name /> */}
      {/* <Timerr /> */}
      {/* <A /> */}
      {/* <Homecontext /> */}
      {/* <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/products"} element={<Product />}>
          <Route path={"electronics"} element={<Electronics />} />
          <Route path={"jewelery"} element={<Jewelery />} />
        </Route>
        <Route path={"/counter"} element={<Counter />} />
        <Route path={"/imagecomp"} element={<ImageCompo />} />
        <Route path={"/allproducts"} element={<AllProducts />} />
        <Route path={"/usernames"} element={<UserNames />} />

        <Route path={"/*"} element={<PageNotFound />} />
      </Routes> */}
      {/* <RefDom /> */}
      {/* <UseReducer /> */}

      {/* <Counter /> */}
    </div>
  );
}

export default App;
