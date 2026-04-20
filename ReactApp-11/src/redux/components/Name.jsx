import { useRef } from "react";
import { useDispatch } from "react-redux";

function Name() {
  let inputRef = useRef(null);
  let dispatch = useDispatch();
  const getData = () => {
    var actionObj = {
      type: "NAME",
      nameComp: inputRef.current.value,
    };

    dispatch(actionObj);
    console.log(actionObj);
  };
  return (
    <div style={{ padding: "50px" }}>
      <h2>Name Component</h2>
      <input ref={inputRef} type="text" placeholder="Add some Data" />
      <button onClick={getData}>Submit</button>
    </div>
  );
}

export default Name;
