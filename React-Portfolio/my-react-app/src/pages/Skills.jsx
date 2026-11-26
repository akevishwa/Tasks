
import React from 'react';

function Skills() {

    return (

        <section className="common-section skills-section">

            <div className="container text-center">

                <h2 className="section-title mb-5">My Skills</h2>

                <div className="row justify-content-center g-4">

                    <div className="col-6 col-md-3">

                        <div className="skill-box">

                            <i className="fa-brands fa-html5 html-icon"></i>

                            <h5 className="mt-3">HTML</h5>

                        </div>

                    </div>

                    <div className="col-6 col-md-3">

                        <div className="skill-box">

                            <i className="fa-brands fa-css3-alt css-icon"></i>

                            <h5 className="mt-3">CSS</h5>

                        </div>

                    </div>


             <div className="col-md-3 col-10">
            <div className="skill-box">
            <i className="fa-brands fa-js text-warning"></i>
            <h4 className="mt-3">JavaScript</h4>
            </div>
          </div>

                </div>

            </div>

        </section>

    );
}

export default Skills;
