import React, { useState } from 'react';

function App() {
    const [inp1, setInp1] = useState('');
    const [inp2, setInp2] = useState('');
    const [inp3, setInp3] = useState('');
    const [age, setAge] = useState('');
    const [fahr, setFahr] = useState('');
    const [v1, setV1] = useState(0);
    const [v2, setV2] = useState(0);
    const [v3, setV3] = useState(0);
    const [v4, setV4] = useState(0);
    const [v5, setV5] = useState(0);

    const [n1, setN1] = useState(0);
    const [n2, setN2] = useState(0);
    const [res1, setRes1] = useState(0);
    const [d1, setD1] = useState('');
    const [d2, setD2] = useState('');
    const [res2, setRes2] = useState(0);
    const [ni4, setNi4] = useState('');
    const [res4, setRes4] = useState(0);
    const [ni5, setNi5] = useState('');
    const [res5, setRes5] = useState(1);

    const [text1, setText1] = useState('');
    const [text2, setText2] = useState('');

    const [checked1, setChecked1] = useState(false);
    const [msg1, setMsg1] = useState('');
    const [html, setHtml] = useState(false);
    const [css, setCss] = useState(false);
    const [js, setJs] = useState(false);

    const [isAdult, setIsAdult] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    
    const [city, setCity] = useState('');
    const [ageGroup, setAgeGroup] = useState('');

    const [radioValue, setRadioValue] = useState('1');
    const [lang, setLang] = useState('');

    const [notes, setNotes] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    // Стейт для даты в виде объекта
    const [objDate, setObjDate] = useState({
        year: 2025,
        month: 12,
        day: 31,
    });

    const cities = ['Москва', 'Санкт-Петербург', 'Краснодар', 'Новосибирск', 'Екатеринбург'];
    const options = cities.map((item, index) => {
        return <option key={index}>{item}</option>;
    });

    function changeHandler(index, event) {
        setNotes([...notes.slice(0, index), event.target.value, ...notes.slice(index + 1)]);
    }

    function getAverage(arr) {
        let sum = 0;
        for (const elem of arr) sum += Number(elem);
        return sum / arr.length;
    }

    // Обработчик для объекта даты
    function handleDateChange(prop, event) {
        setObjDate({ ...objDate, [prop]: event.target.value });
    }

    function getDayOfWeek(y, m, d) {
        const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
        const date = new Date(y, m - 1, d);
        return days[date.getDay()] || 'Некорректная дата';
    }

    function getTranslit(text) {
        const map = { 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch', 'ы': 'y', 'э': 'e', 'ю': 'yu', 'я': 'ya' };
        return text.toLowerCase().split('').map(c => map[c] || c).join('');
    }

    function getSum(text) {
        let sum = 0;
        for (let l of text.split('\n')) sum += Number(l) || 0;
        return sum;
    }

    let adultContent;
    if (isAdult) {
        adultContent = <div>
            <h2>Ура, вам уже есть 18</h2>
            <p>здесь расположен контент только для взрослых</p>
        </div>;
    } else {
        adultContent = <div>
            <p>увы, вам еще нет 18 лет:(</p>
        </div>;
    }

    return (
        <div>
            <input value={inp1} onChange={e => setInp1(e.target.value)} />
            <input value={inp2} onChange={e => setInp2(e.target.value)} />
            <input value={inp3} onChange={e => setInp3(e.target.value)} />
            <input value={age} onChange={e => setAge(e.target.value)} />
            <input value={fahr} onChange={e => setFahr(e.target.value)} />
            <p>{inp1}</p><p>{inp2}</p><p>{inp3.length}</p><p>{2026 - age}</p><p>{(fahr - 32) * 5 / 9}</p>

            <input value={v1} onChange={e => setV1(+e.target.value)} />
            <input value={v2} onChange={e => setV2(+e.target.value)} />
            <input value={v3} onChange={e => setV3(+e.target.value)} />
            <input value={v4} onChange={e => setV4(+e.target.value)} />
            <input value={v5} onChange={e => setV5(+e.target.value)} />
            <p>{(v1 + v2 + v3 + v4 + v5) / 5}</p>

            <hr />

            <input value={n1} onChange={e => setN1(e.target.value)} />
            <input value={n2} onChange={e => setN2(e.target.value)} />
            <button onClick={() => setRes1(Number(n1) + Number(n2))}>Sum</button>
            <button onClick={() => setRes1(Number(n1) * Number(n2))}>Prod</button>
            <p>{res1}</p>

            <input type="date" value={d1} onChange={e => setD1(e.target.value)} />
            <input type="date" value={d2} onChange={e => setD2(e.target.value)} />
            <button onClick={() => setRes2(Math.ceil(Math.abs(new Date(d1) - new Date(d2)) / (1000 * 3600 * 24)))}>Diff</button>
            <p>{res2}</p>

            <input value={ni4} onBlur={() => { let s = 0; for (let c of ni4) s += +c; setRes4(s) }} onChange={e => setNi4(e.target.value)} />
            <p>{res4}</p>

            <input value={ni5} onBlur={() => { let p = 1, n = +ni5; for (let i = 1; i <= n; i++) if (n % i == 0) p *= i; setRes5(p) }} onChange={e => setNi5(e.target.value)} />
            <p>{res5}</p>

            <hr />

            <textarea value={text1} onChange={e => setText1(e.target.value)} />
            <p>{getTranslit(text1)}</p>

            <textarea value={text2} onChange={e => setText2(e.target.value)} />
            <p>{getSum(text2)}</p>

            <hr />

            <input type="checkbox" checked={checked1} onChange={() => setChecked1(!checked1)} />
            <button onClick={() => setMsg1(checked1 ? 'Привет!' : 'Пока!')}>Greet</button>
            <p>{msg1}</p>

            <input type="checkbox" checked={html} onChange={() => setHtml(!html)} /> HTML
            <input type="checkbox" checked={css} onChange={() => setCss(!css)} /> CSS
            <input type="checkbox" checked={js} onChange={() => setJs(!js)} /> JS
            <p>HTML: {html ? 'знаю' : 'не знаю'}</p>
            <p>CSS: {css ? 'знаю' : 'не знаю'}</p>
            <p>JS: {js ? 'знаю' : 'не знаю'}</p>

            <hr />

            <label>
                <input type="checkbox" checked={isAdult} onChange={() => setIsAdult(!isAdult)} />
                Мне уже есть 18 лет
            </label>
            {adultContent}

            <hr />

            <label>
                <input type="checkbox" checked={isVisible} onChange={() => setIsVisible(!isVisible)} />
                Показать абзац
            </label>
            {isVisible && <p>Этот абзац видимый, когда чекбокс отмечен!</p>}

            <hr />
            <select value={city} onChange={e => setCity(e.target.value)}>
                {options}
            </select>
            <p>ваш выбор: {city}</p>

            <hr />

            <select value={ageGroup} onChange={e => setAgeGroup(e.target.value)}>
                <option value="1">от 0 до 12 лет</option>
                <option value="2">от 13 до 17 лет</option>
                <option value="3">от 18 до 25 лет</option>
                <option value="4">старше 25 лет</option>
            </select>
            <p>
                {ageGroup === '1' && 'Вы ребенок'}
                {ageGroup === '2' && 'Вы подросток'}
                {ageGroup === '3' && 'Вы молодой человек'}
                {ageGroup === '4' && 'Вы взрослый человек'}
            </p>

            <hr />

            <input type="radio" name="r1" value="1" checked={radioValue === '1'} onChange={e => setRadioValue(e.target.value)} /> 1
            <input type="radio" name="r1" value="2" checked={radioValue === '2'} onChange={e => setRadioValue(e.target.value)} /> 2
            <input type="radio" name="r1" value="3" checked={radioValue === '3'} onChange={e => setRadioValue(e.target.value)} /> 3
            <p>Выбрано: {radioValue}</p>

            <input type="radio" name="lang" value="JS" checked={lang === 'JS'} onChange={e => setLang(e.target.value)} /> JS
            <input type="radio" name="lang" value="PHP" checked={lang === 'PHP'} onChange={e => setLang(e.target.value)} /> PHP
            <input type="radio" name="lang" value="Python" checked={lang === 'Python'} onChange={e => setLang(e.target.value)} /> Python
            <p>Ваш любимый язык: {lang}</p>
            {lang === 'JS' && <p>Отличный выбор! JS — это круто!</p>}

            <hr />

            <input defaultValue="Начальный текст" />
            <input type="checkbox" defaultChecked={true} /> Чекбокс по умолчанию

            <hr />

            <div>
                {notes.map((note, index) => {
                    return <input key={index} value={note} onChange={event => changeHandler(index, event)} />;
                })}
                <p>Среднее: {getAverage(notes)}</p>
            </div>

            <hr />

            {/* №1 и №2⊗jsrtPmFmsOIB: Редактирование объекта даты */}
            <div>
                <input value={objDate.year} onChange={e => handleDateChange('year', e)} />
                <input value={objDate.month} onChange={e => handleDateChange('month', e)} />
                <input value={objDate.day} onChange={e => handleDateChange('day', e)} />
                <p>Дата: {objDate.year}-{objDate.month}-{objDate.day}</p>
                <p>День недели: {getDayOfWeek(objDate.year, objDate.month, objDate.day)}</p>
            </div>
        </div>
    );
}

export default App;
