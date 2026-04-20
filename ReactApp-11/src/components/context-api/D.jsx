import React from "react";
import { useContext } from "react";
import myContext from "./context-api";
function D() {
  let data = useContext(myContext);
  return (
    <div style={{ padding: "50px" }}>
      <h2>D component</h2>
      <br />
      <h4>Data:{data}</h4>
    </div>
  );
}

export default D;
