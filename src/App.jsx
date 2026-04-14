import React, { useState } from 'react';

// --- Вспомогательные функции для температуры ---
function toCelsius(f) { return (f - 32) * 5 / 9; }
function toFahrenheit(c) { return (c * 9 / 5) + 32; }

// --- Задача №1: Конвертер температур (Один источник истины) ---
function TempConverter() {
    const [temp, setTemp] = useState({ scale: 'c', value: '0' });

    const celsius = temp.scale === 'f' ? toCelsius(temp.value) : temp.value;
    const fahrenheit = temp.scale === 'c' ? toFahrenheit(temp.value) : temp.value;

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
            <h2>1. Конвертер (Цельсий / Фаренгейт)</h2>
            <div>
                Цельсий: <input value={celsius} onChange={e => setTemp({ scale: 'c', value: e.target.value })} />
            </div>
            <div style={{ marginTop: '10px' }}>
                Фаренгейт: <input value={fahrenheit} onChange={e => setTemp({ scale: 'f', value: e.target.value })} />
            </div>
        </div>
    );
}

// --- Задача №2: Исправленный код суммы (Удален стор sum) ---
function getSum(arr) {
    return arr.reduce((res, elem) => res + Number(elem), 0);
}
function RedundantSumFix() {
    const [value, setValue] = useState('');
    const [nums, setNums] = useState([1, 2, 3]);

    // Сумма вычисляется прямо из стейта nums во время рендера
    const sum = getSum(nums);

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
            <h2>2. Исправленная сумма (без лишнего стейта)</h2>
            <p>Сумма: <strong>{sum}</strong></p>
            <input 
                value={value} 
                onChange={e => setValue(e.target.value)} 
                onBlur={() => {
                    setNums([...nums, value]);
                    setValue('');
                }} 
            />
        </div>
    );
}

// --- Задача №3: Исправленное редактирование массива (Удален стор value) ---
function RedundantEditFix() {
    const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
    const [editIndex, setEditIndex] = useState(null);

    function startEdit(index) {
        setEditIndex(index);
    }

    function changeItem(event) {
        const newNotes = [...notes];
        newNotes[editIndex] = event.target.value;
        setNotes(newNotes);
    }

    const result = notes.map((note, index) => {
        return (
            <p 
                key={index} 
                onClick={() => startEdit(index)} 
                style={{ cursor: 'pointer', color: editIndex === index ? 'blue' : 'black' }}
            >
                {note} {editIndex === index && '(редактируется)'}
            </p>
        );
    });

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h2>3. Исправленное редактирование (без лишнего стейта)</h2>
            {result}
            <input 
                value={editIndex !== null ? notes[editIndex] : ''} // значение берем прямо из массива по индексу
                onChange={changeItem} 
                placeholder="Нажми на число выше"
                disabled={editIndex === null}
            />
            <button onClick={() => setEditIndex(null)}>Ок</button>
        </div>
    );
}

function App() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
            <h1>Single Source of Truth (Один источник истины)</h1>
            <TempConverter />
            <RedundantSumFix />
            <RedundantEditFix />
        </div>
    );
}

export default App;
