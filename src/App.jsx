import React from "react";
import { nanoid } from "nanoid";
import uuid from "react-uuid";

// Создаём массив объектов с уникальными ID

function App() {
  function id() {
    return nanoid();
  }

  const item = [
    { id: id(), name: "product1", cost: 100 },
    { id: id(), name: "product2", cost: 200 },
    { id: id(), name: "product3", cost: 300 },
  ];
  let prod = item.map(function (item) {
    return (
      <li key={item.id}>
        {item.id} {item.name} {item.cost} 
      </li>)})
  
  return (
    <>
      <p>
       {prod}
      </p>
    </>
  );
}

export default App;
