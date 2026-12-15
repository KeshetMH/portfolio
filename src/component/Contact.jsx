import React from 'react';
import './Contact.css';
import linkedinIcon from '../images/linkedinIcon.png';
import emailjs from '@emailjs/browser';
import { useRef, useState } from "react";


const Contact = () => {
        const form = useRef();
        const [status, setStatus] = useState('idle'); // idle | sending | sent | error

        const sendEmail = (e) => {
                e.preventDefault();
                setStatus('sending');
                const formElement = form.current;

                emailjs
                  .sendForm('service_4g6db3j', 'template_xdrh5ju', formElement, {
                    publicKey: 'pH92XqDwrtcvg_a3b', //all info from the website
                  })
                  .then(
                    () => {
                      formElement.reset(); //to clean the form
                      setStatus('sent');
                    },
                    (error) => {
                      console.error('EmailJS failed:', error);
                      setStatus('error');
                    },
                  );
              };
return <div className='contact-container' id="contact">{/* {id for the Navbar} */}
                <h1 className='projects-title'>Contact me</h1>
                <p className='contact-intro'>Please fill in the form to keep in touch, or email me at <a href='mailto:keshet17@gmail.com' className='contact-email'>keshet17@gmail.com</a></p>
                <form className='contactForm' ref={form} onSubmit={sendEmail}>
                        <input type="text" className='name' placeholder='Your Name' name='your_name'/>
                        <input type="email" className="email" placeholder='Your Email' name='your_email'/>
                        <textarea name='message' className='msg' rows='5' placeholder='Your Message'></textarea>
                        <button type='submit' value='Send' className='submitBtn' disabled={status === 'sending'}>
                                {status === 'sending' ? 'Sending...' : 'Submit'}
                        </button>
                        {status === 'sent' && <p className='form-message form-success'>Thank you! Your message was sent.</p>}
                        {status === 'error' && <p className='form-message form-error'>Sorry, the message could not be sent. Please email me directly at keshet17@gmail.com.</p>}
                <a href='https://www.linkedin.com/in/keshet-melman-hausman/' target="_blank" rel="noopener noreferrer" className='links'>
                        <img src={linkedinIcon} alt='linkedin' className='link' />
                </a>
                </form>
            
        </div>
}

export default Contact