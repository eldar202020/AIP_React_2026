import React from 'react';

function TempInp({ temp, setTemp }) {
    return (
        <div style={{ marginBottom: '10px' }}>
            <label>Введите температуру: </label>
            <input 
                type="number" 
                value={temp} 
                onChange={e => setTemp(e.target.value)} 
            />
        </div>
    );
}

export default TempInp;
