import React from "react";
import DetailsComponent from "./DetailsComponent";
import { myHomeContext } from "./Home-context";
import { useState } from "react";

function Homecontextt() {
  let [state, setState] = useState("");
  let [data, setData] = useState("");

  const subDate = () => {
    console.log(state);
    setData(state);
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Home Component</h2>
      <input
        type="text"
        placeholder="Enter a text"
        onChange={(event) => {
          setState(event.target.value);
        }}
      />
      <button onClick={subDate}>Submit</button>

      <myHomeContext.Provider value={data}>
        <DetailsComponent />
      </myHomeContext.Provider>
    </div>
  );
}

export default Homecontextt;
