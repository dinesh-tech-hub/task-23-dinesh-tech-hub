
import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    return (
        <div>
            <div>
                <button onClick={() => navigate("/")}>Home</button>
                <button onClick={() => navigate("/about")}>About</button>
                <button onClick={() => navigate("/contact")}>Contact</button>
            </div>

            <hr />

            <h1>About Me</h1>
            <p>
                My name is Dinesh. I am a Master of Computer Applications graduate.
            </p>
            <h2>Education</h2>
            <p>Master of Computer Applications (MCA)</p>
            <h2>My Skills</h2>
            <ul>
                <li>Python</li>
                <li>JavaScript</li>
                <li>React.js</li>
                <li>HTML and CSS</li>
                <li>SQL</li>
            </ul>
            <h2>My Interests</h2>
            <p>
                I am interested in web development, Data Science, Artificial Intelligence and Machine Learning.
            </p>
        </div>
    );
}

export default About;
