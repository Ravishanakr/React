import React, { useState, useRef } from "react";

function Timerr() {
  let [timer, setTimer] = useState(0);
  // let [timerId, setTimerId] = useState();
  const timerid = useRef(); // timerid={current:undefined}

  //timerid.current=new value

  const starttimer = () => {
    // timerId = setInterval(() => {
    //   setTimer((prevtimer) => prevtimer + 1);
    //   console.log(timer);
    // }, 1000);

    //setTimerId(timerId);

    timerid.current = setInterval(() => {
      setTimer((prevtimer) => prevtimer + 1);
      console.log(timer);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerid.current);
    console.log("Hello");
  };

  const reset = () => {
    setTimer(0);
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "100px auto",
        textAlign: "center",
        boxShadow: "0 0 10px black",
        padding: "50px",
      }}
    >
      <h3>Timer App:{timer}</h3>
      <button onClick={starttimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Timerr;

//1st Case

// let timer = 0;

// function setTimer(newValue) {
//   timer = newValue;
//   console.log("Timer:", timer);
// }

// function start() {
//   let capturedTimer = timer;   // closure captures 0

//   setInterval(function () {
//     setTimer(capturedTimer + 1);
//   }, 1000);
// }

// start();

// 2nd Case
// let timer = 0;

// function setTimer(newValue) {
//   timer = newValue;
//   console.log("Timer:", timer);
// }

// function start() {
//   let capturedTimer = timer;

//   setInterval(function () {
//     setTimer(capturedTimer + 1);
//   }, 1000);
// }

// start();
