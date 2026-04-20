import React, { useRef } from "react";

function RefDom() {
  let h2Obj = useRef(null); //h2Obj={current:undefined} //key,value
  let buttonObj = useRef(null);

  const changeContentandStyle = () => {
    h2Obj.current.innerText = "DOM manipulation using Ref concept";
    h2Obj.current.style.color = "red";

    buttonObj.current.style.padding = "10px 10px";
    buttonObj.current.style.color = "green";
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2 ref={h2Obj}>DOM manipulation using useRef() hook</h2>

      <button ref={buttonObj} onClick={changeContentandStyle}>
        change the content and style
      </button>
    </div>
  );
}

export default RefDom;
