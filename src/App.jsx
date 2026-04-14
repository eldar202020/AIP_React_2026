import React from 'react';
import classes from './App.module.css'; // Импортируем стили как объект classes
import Inputs from './Inputs'; // Импортируем дочерний компонент

function App() {
    return (
        /* Применяем стили через объект classes */
        <div className={classes.appContainer}>
            <h1 className={classes.mainTitle}>Приложение с CSS Modules</h1>
            
            <div className={classes.inputsWrapper}>
                <p>Ниже расположены стилизованные инпуты:</p>
                <Inputs />
            </div>
        </div>
    );
}

export default App;
