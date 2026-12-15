import React from 'react';
import './Projects.css';
import mentora from '../images/mentora-app.png'


const Projects = () => {
return <div className='projects-container' id="projects">{/* {id for the Navbar} */}
        <h1 className='projects-title'>Projects</h1>
        <section className='projects-section'>
                <div className='project-text'>
                <h2>Mentora App</h2>
                <p>MENTORA is my final project from the web development bootcamp. I worked on it as both product owner and developer, with the goal of making it easy for people to reach their health goals through personalized, AI-driven workout and nutrition plans.
                After signing up, users enter key information such as their age, weight, height and fitness goals, and the AI generates a customized plan.
                </p>
                <p>I defined the requirements, user stories and backlog, planned the work in iterations, let people try the app, and changed features based on their feedback.
                </p>
                <p>Built with React, JavaScript, HTML and CSS, an AI model, and external exercise and nutrition APIs.
                </p>
                </div>
                <div>
                 <img className='img-project' src={mentora}/>
                 <a href='https://mentora.surge.sh/' target="_blank" rel="noopener noreferrer">
                        <button>See project</button>
                 </a>
                </div>
        </section>

        </div>
}

export default Projects