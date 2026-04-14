import React, { useState } from 'react';

function UserField({ id, text, type, editUser }) {
    const [isEdit, setIsEdit] = useState(false);
    
    return (
        <td>
            {isEdit 
                ? <input 
                    value={text} 
                    onChange={event => editUser(id, type, event.target.value)} 
                    onBlur={() => setIsEdit(false)}
                    autoFocus
                  /> 
                : <span onClick={() => setIsEdit(true)} style={{ cursor: 'pointer', borderBottom: '1px dashed blue' }}>
                    {text}
                  </span>
            }
        </td>
    );
}

export default UserField;
