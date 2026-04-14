import React from 'react';
import styles from './Inputs.module.css';

const Inputs = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', padding: '20px' }}>
            <input className={styles.inputRed} placeholder="Красный инпут" />
            <input className={styles.inputGreen} placeholder="Зеленый инпут" />
            <input className={styles.inputBlue} placeholder="Синий инпут" />
        </div>
    );
};

export default Inputs;
