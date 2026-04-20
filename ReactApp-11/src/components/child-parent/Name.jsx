import React from "react";
import Display from "./Display";
import { useState } from "react";

function Name() {
  let [data, setData] = useState("");

  return (
    <div style={{ padding: "50px" }}>
      <h3>Name Component</h3>
      <h3>Child Data:{data}</h3>
      <p></p>
      <br />
      <br />
      <br />
      <hr />
      <Display data={setData} />
    </div>
  );
}

export default Name;
