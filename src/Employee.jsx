import React from 'react';

function Employee({ firstName, lastName, middleName, salary }) {
  return (
    <div style={{ border: '1px solid #777', padding: '10px', margin: '15px 0', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
      <p>Фамилия: <strong>{lastName}</strong></p>
      <p>Имя: <strong>{firstName}</strong></p>
      <p>Отчество: <strong>{middleName}</strong></p>
      <p>Зарплата: <span style={{ color: 'green' }}>{salary} руб.</span></p>
    </div>
  );
}

export default Employee;
