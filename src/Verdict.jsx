import React from 'react';

function Verdict({ temp }) {
    let result;
    const t = Number(temp);

    if (t <= 0) {
        result = 'Твердое (лед)';
    } else if (t >= 100) {
        result = 'Газообразное (пар)';
    } else {
        result = 'Жидкое (вода)';
    }

    return (
        <p>
            Состояние воды: <strong>{result}</strong>
        </p>
    );
}

export default Verdict;
