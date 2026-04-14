import React from 'react';
import UserField from './UserField';

function User({ id, name, surname, age, editUser }) {
    return (
        <tr>
            <td>{id}</td>
            
            <UserField 
                id={id} 
                text={name} 
                type="name" 
                editUser={editUser} 
            />
            
            <UserField 
                id={id} 
                text={surname} 
                type="surname" 
                editUser={editUser} 
            />
            
            <UserField 
                id={id} 
                text={age} 
                type="age" 
                editUser={editUser} 
            />
        </tr>
    );
}

export default User;
