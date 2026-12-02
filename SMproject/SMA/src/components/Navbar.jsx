import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {

    return (

        <nav className="navbar">

            <h2>Student Management</h2>

            <div className="navlinks">

                <Link to="/">Home</Link>

                <Link to="/students">Students</Link>

                <Link to="/add-student">Add Student</Link>

            </div>

        </nav>

    );
}

export default Navbar;