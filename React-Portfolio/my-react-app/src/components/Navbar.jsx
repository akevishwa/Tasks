
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {

    return (

        <nav className="navbar navbar-expand-lg bg-dark shadow-sm sticky-top">

            <div className="container">

                <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/">

                    <img src="/lhlogo.jpg" width="40" height="40" className="rounded" alt="Logo" />

                    Vishwanath Selvam

                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">

                    <ul className="navbar-nav ms-auto gap-lg-3">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/skills">Skills</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">Contact</Link>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;
