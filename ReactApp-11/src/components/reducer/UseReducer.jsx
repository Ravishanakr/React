import { useReducer } from "react";

const reducerfn = (action) => {
  return "Ravi";
};

function UseReducer() {
  let [state, dispatch] = useReducer(reducerfn, 100);

  const modifyState = () => {
    dispatch();
  };

  return (
    <div style={{ padding: "100px" }}>
      <h2>Use Reducer Hook :{state}</h2>
      <button onClick={modifyState}>Update State</button>
    </div>
  );
}

export default UseReducer;
