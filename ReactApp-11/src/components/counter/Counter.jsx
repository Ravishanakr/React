import "./counter.css";
import React, { useReducer } from "react";
import counterReducer from "./countReducer";

function Counter() {
  let [state, dispatch] = useReducer(counterReducer, { count: 0 });

  const incCount = () => {
    dispatch({ type: "INC" });
  };

  const decCount = () => {
    dispatch({ type: "DEC" });
  };

  const clear = () => {
    state = { count: 0 };
  };

  return (
    <div className="reducerCounter">
      <h3>Counter App with use Hook:{state.count}</h3>
      <button onClick={incCount}>incCount</button>
      <button onClick={decCount}>decCount</button>
      <button onClick={clear}>clear</button>
    </div>
  );
}

export default Counter;
