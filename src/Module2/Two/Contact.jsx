import React from 'react';
import {useNavigate} from 'react-router-dom';

function Contact() {
    const navigate= useNavigate();
    return(
        <div>
            <div>
            <button  onClick={() => navigate("/")}>
                Home
            </button>

            <button  onClick={() => navigate("/about")}>
                About
            </button>

            <button onClick={() => navigate("/contact")}>
                Contact
            </button>
                </div>
                <hr />

            <h1>Contact Me</h1>

            <p>
                Feel free to contact me for any
                opportunities or queries.
            </p>

            <h2>My Contact Details</h2>
            <p>Email: jaishreeram@gmail.com</p>
            <p>Location: Tamil Nadu, India</p>

            <button onClick={() => navigate("/")}>
                Back to Home
            </button>
        </div>
    )
}

export default Contact