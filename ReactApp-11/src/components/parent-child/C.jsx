import React from "react";

const cStyles = {
  width: "200px",
  boxShadow: "0 0 10px blue",
  textAlign: "center",
  padding: "50px",
  margin: "20px auto",
};

function C(prop2) {
  return (
    <div style={cStyles}>
      <h2>C Component</h2>
      <h5>Data: {prop2.data}</h5>
    </div>
  );
}

export default C;
