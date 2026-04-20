import React from "react";
import { useSelector } from "react-redux";

function Display() {
  let data = useSelector((storeData) => {
    return storeData;
  });

  return (
    <div style={{ padding: "50px" }}>
      <h2>Details Component</h2>
      <p style={{ color: "green", fontWeight: "bold" }}>{data.name}</p>
    </div>
  );
}

export default Display;
