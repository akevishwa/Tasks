import React from 'react';

function StudentCard({ name, age, department }) {

    return (

        <div className="student-card">

            <h3>{name}</h3>

            <p>Age: {age}</p>

            <p>Department: {department}</p>

        </div>

    );

}

export default StudentCard;