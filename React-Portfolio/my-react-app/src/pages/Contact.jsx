
import React from 'react';

function Contact() {

    return (

        <section className="common-section">

            <div className="container text-center">

                <h2 className="section-title">Contact Me</h2>

                <p className="contact-text mt-4">
                    Email: vishwanathselvam16@gmail.com
                </p>

                <a
                    href="mailto:vishwanathselvam16@gmail.com"
                    className="btn btn-primary px-4 mt-3"
                >
                    <i className="fa-solid fa-envelope me-2"></i>
                    Send Email
                </a>

            </div>

        </section>

    );
}

export default Contact;
