import React from "react";
import { nanoid } from "nanoid";
import uuid from "react-uuid";

// Создаём массив объектов с уникальными ID
const items = [{ id: 1, text: 'Привет' }, { id: 2, text: 'Мир' }];

function MyList() {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}

export default App;