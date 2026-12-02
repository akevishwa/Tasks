import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddStudent({ addStudent }) {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [department, setDepartment] = useState("");

    const [error, setError] = useState("");


    const handleSubmit = (e) => {

        e.preventDefault();

        if (!name.trim() || !age || !department.trim()) {

            setError("Please fill all the fields!");

            return;
        }

        const newStudent = {

            // id: Date.now(),

            name: name,

            age: Number(age),

            department: department

        };

        addStudent(newStudent);

        navigate("/students");

    };

    return (

        <div className="form-container">

            <h1>Add New Student</h1>

            <form onSubmit={handleSubmit}>

                <label>Student Name</label>

                <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Age</label>

                <input
                    type="number"
                    placeholder="Enter student age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <label>Department</label>

                <input
                    type="text"
                    placeholder="Enter department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />

                {error && (
 
                    <p className="error">
                        {error}
                    </p>

                )}

                <button type="submit" className="btn">
                    Submit
                </button>

            </form>

        </div>

    );

}

export default AddStudent;