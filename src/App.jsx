import React from "react";

function App() {
  const arr = [<li>1</li>, <li>2</li>, <li>3</li>, <li>4</li>, <li>5</li>];
  let arr_38 = [];
  for (let i = 1; i < 6; i++) {
    arr_38.push(<li>{i}</li>);
  }
  const arr_39 = ["a", "b", "c", "d", "e"];
  let res = arr_39.map(function (item) {
    return <li>{item}</li>;
  });
  let res_40 = arr_39.map(function (item, index) {
    return <li key={index}> {item}</li>;
  });
  const users = [
    { id: 1, name: "user1", surn: "surn1", age: 30 },
    { id: 2, name: "user2", surn: "surn2", age: 31 },
    { id: 3, name: "user3", surn: "surn3", age: 32 },
  ];
  let user = users.map(function (item, index) {
    return (
      <li key={index}>
        {" "}
        {item.name} {item.surn} {item.age}
      </li>
    );
  });
  let user_42 = users.map(function (item) {
    return (
      <li key={item.id}>
        {" "}
        {item.name} {item.surn} {item.age}
      </li>
      
    );
  });
  let user_43 = users.map(function (item) {
    return (
      <tr key={item.id}>
        <td> {item.id} </td>
        <td> {item.name} </td>
        <td> {item.surn} </td>
        <td> {item.age} </td>
      </tr>
    );
  });
  return (
    <>
      {/* Задание 37 */}
      <ul>{arr}</ul>
      <br />

      {/* Задание 38 */}
      <ul>{arr_38}</ul>
      <br />

      {/* Задание 39 */}
      <ul>{res}</ul>
      <br />

      {/* Задание 40 */}
      <ul>{res_40}</ul>
      <br />

      {/* Задание 41 */}
      <ul>{user}</ul>
      <br />

      {/* Задание 42 */}
      <ul>{user_42}</ul>
      <br />

      {/* Задание 43 */}
      <br />
      <table>
        <thead>
          <tr>
            <tb> id </tb>
            <tb> name </tb>
            <tb> surname </tb>
            <tb> age </tb>
          </tr>
        </thead>
        <tbody>{user_43}</tbody>
      </table>
    </>
  );
}

export default App;
