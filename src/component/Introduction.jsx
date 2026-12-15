import React from 'react';
import './Introduction.css'
import me from '../images/Keshet.jpeg'


const Introduction = () => {
return <div className="intro" id="intro">
        <div className='introContent'>
            <span className='hello'>Hi,</span>
            <span className='introText'>I'm <span className='introName'>Keshet</span><br />Project Manager<br />&amp; Web Developer</span>
            <a
                href='./KeshetCV.pdf'
                download='Keshet Melman Hausman CV.pdf'
                className="download-button"
                >
                <button className='CV'>Download CV</button>
           </a>
        </div>
        <div>
                <img className ="img-me" src={me} alt='me'/>
        </div>
        </div>
}

export default Introduction