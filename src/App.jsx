import React, { useState } from 'react';
import User from './User';

const initUsers = [
    { id: 1, name: 'user1', surname: 'surn1', age: 30 },
    { id: 2, name: 'user2', surname: 'surn2', age: 31 },
    { id: 3, name: 'user3', surname: 'surn3', age: 32 },
];

function App() {
    // Родитель хранит стейт с данными
    const [users, setUsers] = useState(initUsers);

    // Функция для изменения данных, которую прокидываем вниз
    function editUser(id, field, value) {
        setUsers(users.map(user => {
            if (user.id === id) {
                return { ...user, [field]: value };
            }
            return user;
        }));
    }

    const items = users.map(user => {
        return (
            <User 
                key={user.id} 
                id={user.id} 
                name={user.name} 
                surname={user.surname} 
                age={user.age} 
                editUser={editUser}
            />
        );
    });

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Редактирование по клику (локальный стейт ячеек)</h1>
            <p>Нажмите на любое значение в таблице, чтобы отредактировать его:</p>
            <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Имя</th>
                        <th>Фамилия</th>
                        <th>Возраст</th>
                    </tr>
                </thead>
                <tbody>
                    {items}
                </tbody>
            </table>
        </div>
    );
}

export default App;
