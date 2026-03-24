import React from "react";

function App() {
  const isAdult = true;
  const age = 19;
  const isAuth = false;
  let text;
  if (isAdult) {
    text = <p>пользователю уже есть 18 лет</p>;
  } else {
    text = <p>Еще менкий</p>;
  }

/* тут вывод на экран */
  return <>
  {text}
  {age>=18 ? <p>пользователю уже есть 18 лет</p>: <p>Еще менкий</p>}
  {isAuth && <p>вы авторизованы</p>}
  {!isAuth && <p>Авторизуйтесь</p>}
  </>;
}


export default App;
