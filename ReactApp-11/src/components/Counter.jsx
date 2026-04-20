import "./Counter.css";
import { useState } from "react";

function Counter() {
  var [state, setState] = useState(0); //state=undefined

  const increseCount = () => {
    setState(state + 1);
  };

  return (
    <div className="counter">
      <h2>Counter App in React</h2>
      <p>Count Value :{state}</p>

      <button onClick={increseCount}>Increse Count</button>
    </div>
  );
}

export default Counter;
