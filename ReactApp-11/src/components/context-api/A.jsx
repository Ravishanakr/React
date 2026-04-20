import React from "react";
import B from "./B";
import myContext from "./context-api";

function A() {
  return (
    <div style={{ padding: "50px" }}>
      <h2>A component</h2>
      <button>Submit</button>
      <br />
      <hr />

      <myContext.Provider value={100}>
        <B />
      </myContext.Provider>
    </div>
  );
}

export default A;
