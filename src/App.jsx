import React from "react";

function App() {
  function getDigitsSum(num) {
    return String(Math.abs(num))
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }
  const result = getDigitsSum(123);

  function show1() {
    alert(1);
  }

  function show2() {
    alert(2);
  }
  function topalert(nam) {
    alert(nam);
  }
  function func(event) {
    console.log(event); // объект с событием
  }
  function func2(event) {
    console.log(event.target); // объект с событием
  }
  function func(arg1, event, arg2) {
    console.log(arg1, event, arg2);
  }

  return (
    <>
      {result}
      <br />
      {getDigitsSum(12345)}
      <br />
      <div>
        <button onClick={show1}>act1</button>
        <br />
        <button on onClick={show2}>
          act2
        </button>
        <br />
        <br />
        <button onClick={() => topalert(1)}>act1</button>
        <br />
        <button onClick={() => topalert(2)}>act2</button>
        <br />
        <button onClick={() => topalert(3)}>act3</button>
        <br />
        <br />
        <button onClick={func}>act</button>
        <br />
        <button onClick={func2}>act</button>Э
		<br />
		<button onClick={event => func('первый', event, 'третий')}>act</button>
      </div>
    </>
  );
}

export default App;
