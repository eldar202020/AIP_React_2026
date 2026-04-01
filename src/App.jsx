import React from "react";
import { nanoid } from "nanoid";


function App() {
    const [user, setUser] = useState({
        firstName: 'Иван',
        lastName: 'Петров',
        age: 25
    });
    
    const updateName = () => {
        setUser({ ...user, firstName: 'Алексей' });
    };
    
    const updateAge = () => {
        setUser({ ...user, age: user.age + 1 });
    };
    
    return (
        <div>
            <p>Имя: {user.firstName}</p>
            <p>Фамилия: {user.lastName}</p>
            <p>Возраст: {user.age}</p>
            <button onClick={updateName}>Изменить имя</button>
            <button onClick={updateAge}>Увеличить возраст</button>
        </div>
    );
}

export default App;