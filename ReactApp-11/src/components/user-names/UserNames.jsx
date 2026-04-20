import React, { useState } from "react";

function UserNames() {
  let [names, setNames] = useState([
    "Raj",
    "Mohan",
    "Riya",
    "Raj",
    "Mohan",
    "Riya",
  ]);

  return (
    <div>
      <h2>UserNames</h2>
      <ul>
        {names.map(function (element, index) {
          return <li>{element}</li>;
        })}
      </ul>
    </div>
  );
}
export default UserNames;
