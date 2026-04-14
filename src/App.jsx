import React, { useState } from 'react';

// Начальные данные для объектов
const initNotes = [
    { id: '1', prop1: 'value11', prop2: 'value12', prop3: 'value13' },
    { id: '2', prop1: 'value21', prop2: 'value22', prop3: 'value23' },
    { id: '3', prop1: 'value31', prop2: 'value32', prop3: 'value33' },
];

// Начальные данные для продуктов (показ/скрытие)
const initProducts = [
    { id: 'p1', name: 'Продукт 1', desc: 'Длинное описание 1', show: false },
    { id: 'p2', name: 'Продукт 2', desc: 'Длинное описание 2', show: false },
    { id: 'p3', name: 'Продукт 3', desc: 'Длинное описание 3', show: false },
];

function App() {
    // --- Состояния для простых массивов ---
    const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
    const [value, setValue] = useState('');
    const [editValue, setEditValue] = useState('');
    const [editIndex, setEditIndex] = useState(null);

    // --- Состояния для массивов объектов ---
    const [notesObj, setNotesObj] = useState(initNotes);
    const [p1, setP1] = useState('');
    const [p2, setP2] = useState('');
    const [p3, setP3] = useState('');
    const [editId, setEditId] = useState(null); // Для редактирования объектов

    // --- Состояние для продуктов (показ/скрытие) ---
    const [products, setProducts] = useState(initProducts);

    // --- Функции для простых массивов ---
    function addNote() { setNotes([...notes, notes.length + 1]); }
    function addFromInput() { if (value.trim() !== '') { setNotes([...notes, value]); setValue(''); } }
    function squareNote(index) { setNotes(notes.map((note, i) => (i === index ? Number(note) * Number(note) : note))); }
    function deleteNote(index) { setNotes(notes.filter((_, i) => i !== index)); }
    function startEdit(index) { setEditValue(notes[index]); setEditIndex(index); }
    function handleBlur() { if (editIndex !== null) setNotes(notes.map((note, i) => (i === editIndex ? editValue : note))); }
    function reverseNotes() { setNotes([...notes].reverse()); }

    // --- Функции для массивов объектов ---
    function addObject() {
        const newId = String(Date.now());
        const newObj = { id: newId, prop1: 'new1', prop2: 'new2', prop3: 'new3' };
        setNotesObj([...notesObj, newObj]);
    }

    function addObjectFromInputs() {
        const newId = String(Date.now());
        const newObj = { id: newId, prop1: p1, prop2: p2, prop3: p3 };
        setNotesObj([...notesObj, newObj]);
        setP1(''); setP2(''); setP3('');
    }

    function deleteObj(id) {
        setNotesObj(notesObj.filter(note => note.id !== id));
    }

    function editObj(id) {
        const found = notesObj.find(note => note.id === id);
        if (found) {
            setP1(found.prop1);
            setP2(found.prop2);
            setP3(found.prop3);
            setEditId(id);
        }
    }

    function saveObj() {
        if (editId) {
            setNotesObj(notesObj.map(note => {
                if (note.id === editId) {
                    return { ...note, prop1: p1, prop2: p2, prop3: p3 };
                }
                return note;
            }));
        }
    }

    // --- Функции для продуктов (Показ/скрытие) ---
    function toggleProductShow(id) {
        setProducts(products.map(product => {
            if (product.id === id) {
                return { ...product, show: !product.show };
            }
            return product;
        }));
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Работа с данными в React</h1>

            {/* Часть 1: Простые массивы */}
            <section style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>Простые массивы</h2>
                <input value={value} onChange={e => setValue(e.target.value)} placeholder="Новый текст" />
                <button onClick={addFromInput}>Добавить</button>
                <button onClick={reverseNotes}>Перевернуть</button>
                <div style={{ margin: '10px 0' }}>
                    <input value={editValue} onChange={e => setEditValue(e.target.value)} onBlur={handleBlur} placeholder="Редактирование" />
                </div>
                <ul>
                    {notes.map((note, index) => (
                        <li key={index}>
                            <span onClick={() => { squareNote(index); startEdit(index); }} style={{ cursor: 'pointer', marginRight: '10px' }}>{note}</span>
                            <button onClick={() => deleteNote(index)}>X</button>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Часть 2: Массивы объектов */}
            <section style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>Массивы объектов</h2>

                <div style={{ marginBottom: '10px' }}>
                    <input value={p1} onChange={e => setP1(e.target.value)} placeholder="prop1" />
                    <input value={p2} onChange={e => setP2(e.target.value)} placeholder="prop2" />
                    <input value={p3} onChange={e => setP3(e.target.value)} placeholder="prop3" />
                    <button onClick={addObjectFromInputs} style={{ marginTop: '5px' }}>Добавить</button>
                    <button onClick={saveObj} style={{ marginLeft: '10px' }}>Сохранить изменения</button>
                </div>

                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {notesObj.map(note => (
                        <li key={note.id} style={{ borderBottom: '1px dotted #ccc', padding: '10px 0' }}>
                            <span>{note.prop1}</span> | <span>{note.prop2}</span> | <span>{note.prop3}</span>
                            <button onClick={() => deleteObj(note.id)} style={{ marginLeft: '15px' }}>Удалить</button>
                            <button onClick={() => editObj(note.id)} style={{ marginLeft: '5px' }}>В инпуты</button>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Часть 3: Продукты (Показ/скрытие) */}
            <section style={{ border: '1px solid #ddd', padding: '15px' }}>
                <h2>Продукты (Показ/скрытие)</h2>
                {products.map(product => (
                    <p key={product.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                        <strong>{product.name}</strong>
                        <button onClick={() => toggleProductShow(product.id)} style={{ marginLeft: '10px' }}>
                            {product.show ? 'Скрыть описание' : 'Показать описание'}
                        </button>
                        {product.show && <i style={{ display: 'block', color: 'gray' }}>{product.desc}</i>}
                    </p>
                ))}
            </section>
        </div>
    );
}

export default App;
