import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import StudentList from './pages/StudentList';
import AddStudent from './pages/AddStudent';

import './App.css';


const initialStudents = [
    {
        id: 1,
        name: "Madison",
        age: 21,
        department: "Computer Science"
    },
    {
        id: 2,
        name: "Ryan",
        age: 22,
        department: "Information Technology"
    },
    {
        id: 3,
        name: "Alex",
        age: 20,
        department: "Computer Science"
    }
];

function App() {


    const [students, setStudents] = useState(initialStudents);


    const [message, setMessage] = useState("");

  
    useEffect(() => {
        document.title = `Students (${students.length}) | Student Management System`;
    }, [students]);

    // Function to add a new student
    const addStudent = (newStudent) => {

        setStudents([...students, newStudent]);

        setMessage("Student added successfully!");
    };

    return (
        <>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/students"
                    element={
                        <StudentList
                            students={students}
                            message={message}
                            setMessage={setMessage}
                        />
                    }
                />

                <Route
                    path="/add-student"
                    element={
                        <AddStudent
                            addStudent={addStudent}
                        />
                    }
                />

            </Routes>

        </>
    );
}

export default App;