
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {

    return (

        <section className="home-section">

            <div className="container">

                <div className="row align-items-center">

                    <div className="col-md-6">

                        <p className="text-primary fw-semibold mb-2">
                            WELCOME TO MY PORTFOLIO
                        </p>

                        <h1 className="display-4 fw-bold">
                            Hi, I'm Vishwa
                        </h1>

                        <h3 className="text-secondary mt-3">
                            I'm a Web Developer
                        </h3>

                        <p className="text-secondary mt-3">
                            Creating simple and responsive websites.
                        </p>

                        <Link to="/contact" className="btn btn-primary mt-3 px-4 py-2">
                            Contact Me
                        </Link>

                    </div>

                    <div className="col-md-6 text-center mt-5 mt-md-0">

                        <img
                            src="/kidpfp.jpg"
                            alt="Vishwa"
                            className="profile-img"
                        />

                    </div>

                </div>

            </div>

        </section>

    );
}

export default Home;
