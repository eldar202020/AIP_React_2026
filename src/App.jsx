import React from "react";
import { nanoid } from "nanoid";
import uuid from "react-uuid";

// Создаём массив объектов с уникальными ID

function App() {
  function id() {
    return nanoid();
  }

  const prods = [
    { id: id(), name: "product1", cost: 100 },
    { id: id(), name: "product2", cost: 200 },
    { id: id(), name: "product3", cost: 300 },
  ];
  return (
    <>
      <p>
        {prods.id}   
        {prods.name}
        {prods.cost}
      </p>
    </>
  );
}

export default App;
