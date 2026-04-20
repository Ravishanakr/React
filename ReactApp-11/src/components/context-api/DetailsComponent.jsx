import React, { useContext } from "react";
import { myHomeContext } from "./Home-context";

function DetailsComponent() {
  let data = useContext(myHomeContext);

  console.log(data, "ddddd");
  return (
    <div>
      <h2>Details Component</h2>
      <h4>Data:{data}</h4>
    </div>
  );
}

export default DetailsComponent;
