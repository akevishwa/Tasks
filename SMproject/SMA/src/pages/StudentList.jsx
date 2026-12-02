import React from 'react';
import { Link } from 'react-router-dom';
import StudentCard from '../components/StudentCard';

function StudentList({ students, message, setMessage }) {

    return (

        <div className="container">

            <h1>Student List</h1>

            <Link to="/add-student" className="btn">
                Add Student
            </Link>

            {/* Success message */}

            {message && (

                <div className="success">

                    {message}

                    <button onClick={() => setMessage("")}>
                        X
                    </button>

                </div>

            )}

            {/* Display student details */}

            <div className="student-list">

                {students.map((student) => (

                    <StudentCard
                        key={student.id}
                        name={student.name}
                        age={student.age}
                        department={student.department}
                    />

                ))}

            </div>

        </div>

    );

}

export default StudentList;