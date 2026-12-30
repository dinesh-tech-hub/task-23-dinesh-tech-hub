import React from 'react';
import {useNavigate} from 'react-router-dom';

function Home() {
    const navigate= useNavigate();
    return(
        <div>
            <div>
            <button onClick={() => navigate("/")}>
                Home
            </button>

            <button onClick={() => navigate("/about")}>
                About
            </button>

            <button onClick={() => navigate("/contact")}>
                Contact
            </button>
                </div>
                <hr />

            <h1>Welcome to My Website!</h1>
            <h2>Hello, I'm Dinesh</h2>
            <p>
                Welcome to my personal website. I am interested in web development and learning new technologies.
            </p>
            <p>
                Explore my website to know more about me and get in touch with me.
            </p>

            <button onClick={() => navigate("/about")}>
                Get Started
            </button>
        </div>
    )
}

export default Home