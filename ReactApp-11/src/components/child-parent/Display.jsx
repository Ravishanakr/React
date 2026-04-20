import { useState } from "react";
import { React } from "react";

function Display({ data }) {
  let [childData, setChildData] = useState("React Js");

  return (
    <div>
      <h2>Display Component</h2>
      <br />
      <button
        onClick={() => {
          data(childData);
        }}
      >
        Pass Data to Parent
      </button>
    </div>
  );
}

export default Display;
