import { useState } from 'react';
import './Footer.css'
import axios from 'axios';
import { Link } from 'react-router-dom';
const Footer = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [subject, setSubject] = useState('')
    const [message, setMessage] = useState('')
    const handelSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post('http://127.0.0.1:8000/api/contact', {
                name,
                email,
                subject,
                message,
            });
            alert("Form submitted successfully");
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
        } catch (error) {
            console.error(error);
            alert("Error submitting form");
        } finally {
        }
    };
    return (
        <div>
            <footer className="footer">
                <div className="container-fluid px-lg-5">
                    <div className="row">
                        <div className="col-md-9 py-5">
                            <div className="row">
                                <div className="col-md-4 mb-md-0 mb-4 text">
                                    <h2 className="footer-heading">About us</h2>
                                    <p>THYO Softech Pvt. Ltd. is a technology services company that specializes in delivering innovative digital solutions, including web and mobile application development, custom software solutions, UI/UX design, and IT consulting.</p>
                                    <ul className="ftco-footer-social p-0 " data-aos="zoom-in-up">
                                        <li><a href="https://www.facebook.com/" target='_blank' title="Facebook"><i className="fa-brands fa-facebook"></i></a></li>
                                        <li><a href="https://www.instagram.com/" target='_blank' title="Instagram"><i className="fa-brands fa-instagram"></i></a></li>
                                        <li><a href="https://www.twitter.com/" target='_blank' title="Twitter"><i className="fa-brands fa-x-twitter"></i></a></li>
                                        <li><a href="https://www.youtube.com/" target='_blank' title="YouTube"><i className="fa-brands fa-youtube"></i></a></li>
                                    </ul>
                                </div>
                                <div className="col-md-8">
                                    <div className="row justify-content-center">
                                        <div className="col-md-12 col-lg-10">
                                            <div className="row">
                                                <div className="col-md-4 mb-md-0 mb-4 text">
                                                    <h2 className="footer-heading">Services</h2>
                                                    <ul className="list-unstyled">
                                                        <li><a href="#" className="py-1 d-block">Website Development</a></li>
                                                        <li><a href="#" className="py-1 d-block">Software Development</a></li>
                                                        <li><a href="#" className="py-1 d-block">Mobile Application</a></li>
                                                        <li><a href="#" className="py-1 d-block">CCTV Installation</a></li>
                                                        <li><a href="#" className="py-1 d-block">Graphic Design</a></li>
                                                        <li><a href="#" className="py-1 d-block">SEO/Digital Marketing</a></li>
                                                    </ul>
                                                </div>
                                                <div className="col-md-4 mb-md-0 mb-4 text  ">
                                                    <h2 className="footer-heading">Discover</h2>
                                                    <ul className="list-unstyled">
                                                        <li><Link to="about">About us</Link></li>
                                                        <li><Link to="contact">Contact us</Link></li>
                                                        <li><a href="#" className="py-1 d-block">Terms &amp; Conditions</a></li>
                                                        <li><a href="#" className="py-1 d-block">Policies</a></li>
                                                    </ul>
                                                </div>
                                                <div className="col-md-4 mb-md-0 mb-4 text">
                                                    <h2 className="footer-heading">Contact us</h2>
                                                    <ul className="list-unstyled">
                                                        <li><a href="#" className="py-1 d-block"> Plot No.83 Vijay Vihar, Lane-2, Road, Nuagaon, Bhubaneswar, Odisha 751002
                                                        </a></li>
                                                        <li><a href="#" className="py-1 d-block">er.puneet20@gmail.com
                                                        </a></li>
                                                        <li><a href="#" className="py-1 d-block">+91 9937372528
                                                        </a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-md-5">
                                <div className="col-md-12">
                                    <p className="copyright">
                                        © Copyright All rights reserved | Made with <i className="fa fa-heart mx-1"></i> by <a href="#" target="_blank">THYO Softech Pvt. Ltd.
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 py-md-5 py-4 aside-stretch-right pl-lg-5 text">
                            <h2 className="footer-heading">Free consultation</h2>
                            <form onSubmit={handelSubmit} id="contactForm" name="contactForm" className="form-consultation">
                                <div className="form-group">
                                    <input type="text" className="form-control" name="name" id="name" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <input type="email" className="form-control" name="email" id="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <input type="text" className="form-control" name="subject" id="subject" placeholder=" Your Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                                </div>
                                <div className="form-group">
                                    <textarea name="message" className="form-control" id="message" cols="30" rows="3" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                                </div>
                                <div className="form-group">
                                    <button type="submit" className="submitbutton px-3"> Send A Message</button>
                        </div>
                    </form>
                </div>
        </div>
                </div >
            </footer >

        </div >
    )
}

export default Footer
