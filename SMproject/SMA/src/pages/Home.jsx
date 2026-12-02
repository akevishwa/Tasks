import React from 'react';
import { Link } from 'react-router-dom';

function Home() {

    return (

        <div className="home-container">

            <h1>Student Management System</h1>

            <p>
                Welcome to our Student Management Application!
            </p>

            <Link to="/students" className="btn">
                View Students
            </Link>

        </div>

    );

}

export default Home;