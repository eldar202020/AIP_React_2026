import React from "react";

function App() {
  const str1 = "text1";
  const str2 = "text1";
  const name = "user";
  const age = "30";
  const arr_1 = [1, 2, 3, 4, 5];
  const obj_1 = { name: "john", surname: "smit" };
  const textic = "proverca";
  const li1 = <li>text1</li>;
  const li2 = <li>text2</li>;
  const li3 = <li>text3</li>;
  const items = (
    <ul>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </ul>
  );
  return (
    <>
      <div>
        text
        <p class="perv_abz">Я первый абзац</p>
        <p class="vtoroi_abz">я второй абзац</p>
        <ul>
          <li>1</li>
          <li>2</li>
          <li>3</li>
          <li>4</li>
          <li>5</li>
          <li>6</li>
          <li>7</li>
          <li>8</li>
          <li>9</li>
          <li>10</li>
        </ul>
      </div>
      <ul>
        <li>text1</li>
        <li>text2</li>
        <li>text3</li>
      </ul>
      <input />
      <input />
      <input />
      <p>{str1}</p>
      <p>{str2}</p>
      <div>
        name: {name} <br />
        age: {age}
      </div>
      <ul>
        <li>{arr_1[0]}</li>
        <li>{arr_1[1]}</li>
        <li>{arr_1[2]}</li>
        <li>{arr_1[3]}</li>
        <li>{arr_1[4]}</li>
      </ul>
      <p>
        name: <span>{obj_1.name}</span>, <br /> surname:{" "}
        <span>{obj_1.surname}</span>,
      </p>
      <div id={textic}>я див который нужени для проверки</div>
      <ul>
        {li1}
        {li2}
        {li3}
      </ul>
      {items}
      <input type="text" /> <br />
      <input type="text" /> <br />
      <input type="text" /> <br />
	  <table>
		<tbody>
			<tr>
				<td>1</td>
				<td2>2</td2>
				<td>3</td>
			</tr>
			<tr>
				<td>4</td>
				<td>5</td>
				<td>6</td>
			</tr>
			<tr>
				<td>7</td>
				<td>8</td>
				<td>9</td>
			</tr>
		</tbody>
	  </table>
	  {/* лаба 24
	  №1 - ответ: result: 9
	  №2 - ответ result: john smit
	  №3 - jndtn: result: 2
	   */}
    </>
  );
}

export default App;
