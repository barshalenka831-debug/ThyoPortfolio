import './Contact.css'
import Signup from '../SignUP/Signup';
import { useState } from 'react';
import aboutimg from '../../assets/Image/Slider.jpg'
import { Link } from 'react-router-dom'
import axios from 'axios';
const Contact = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [subject, setSubject] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const handelSubmit = async (e) => {
        e.preventDefault();
        // console.log("form submitted");

        setLoading(true);

           try {
      const res = await axios.post('http://127.0.0.1:8000/api/contact', {
        name,
        email,
        subject,
        message,
      });
    //   console.log(res.data);
      alert('Message sent successfully we will contact you soon');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error(err.response || err);
      alert('Error submitting form');
    } finally {
      setLoading(false);
    }
  };
    return (
        <div>
            <section className="hero-wrap hero-wrap-2 hero-responsive" style={{
                backgroundImage: `url(${aboutimg})`, backgroundPosition: 'Center', backgroundSize: 'cover',
            }}>
                <div className="overlay"></div>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-end">
                        <div className="col-md-9  pb-5">
                            <p className="breadcrumbs mb-2">
                                <span className="mr-2">
                                    <Link to="/">Home</Link>
                                </span>/ <span>Contact Us <i className="ion-ios-arrow-forward"></i></span></p>
                            <h1 className="mb-0 bread hero-title-responsive">Contact Us</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="ftco-section bg-body-secondary">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-12">
                            <div className="wrapper">
                                <div className="row no-gutters">
                                    <div className="col-lg-8 col-md-7 order-md-last d-flex align-items-stretch" data-aos="fade-down"
                                        data-aos-easing="linear"
                                        data-aos-duration="1500">
                                        <div className="contact-wrap contact-responsive w-100 p-md-5 p-4">
                                            <h3 className="mb-4">Get in touch</h3>
                                            <div id="form-message-warning" className="mb-4"></div>
                                            <form onSubmit={handelSubmit} id="contactForm" name="contactForm" className="contactForm form-responsive">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <label className="label" htmlFor="name">Full Name</label>
                                                        <input type="text" className="form-control" name="name" id="name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                                                    </div>
                                                    <div className="col-md-6">
                                                        <label className="label" htmlFor="email">Email Address</label>
                                                        <input type="email" className="form-control" name="email" id="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                                    </div>
                                                    <div className="col-md-12">
                                                        <label className="label" htmlFor="subject">Subject</label>
                                                        <input type="text" className="form-control" name="subject" id="subject" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                                                    </div>
                                                    <div className="col-md-12">
                                                        <label className="label" htmlFor="message">Message</label>
                                                        <textarea name="message" className="form-control" id="message" cols="30" rows="4" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <button type="submit" className="submitbutton" disabled={loading}>
                                                            {loading ? 'Sending...' : 'Send Message'}
                                                        </button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-5 d-flex align-items-stretch" data-aos="fade-down"
                                        data-aos-easing="linear"
                                        data-aos-duration="1500">
                                        <div className="info-wrap info-responsive bg-primary w-100 p-md-5 p-4">
                                            <h3>Let's get in touch</h3>
                                            <p className="mb-4">We're open for any suggestion or just to have a chat</p>
                                            <div className="dbox w-100 d-flex align-items-start">
                                                <div className="icon d-flex align-items-center justify-content-center">
                                                    <span className="fa fa-map-marker"></span>
                                                </div>
                                                <div className="text pl-3">
                                                    <p id="address"> <span>Address:</span> Plot No.83 Vijay Vihar, Lane-2, Road, Nuagaon, Bhubaneswar, Odisha 751002</p>
                                                </div>
                                            </div>
                                            <div className="dbox w-100 d-flex align-items-center">
                                                <div className="icon d-flex align-items-center justify-content-center">
                                                    <span className="fa fa-phone"></span>
                                                </div>
                                                <div className="text pl-3">
                                                    <p><span>Phone:</span><br /> <a href="#"> +91 9937372528</a></p>
                                                </div>
                                            </div>
                                            <div className="dbox w-100 d-flex align-items-center">
                                                <div className="icon d-flex align-items-center justify-content-center">
                                                    <span className="fa fa-paper-plane"></span>
                                                </div>
                                                <div className="text pl-3">
                                                    <p><span>Email:</span> <a href="#">er.puneet20@gmail.com</a></p>
                                                </div>
                                            </div>
                                            <div className="dbox w-100 d-flex align-items-center">
                                                <div className="icon d-flex align-items-center justify-content-center">
                                                    <span className="fa fa-globe"></span>
                                                </div>
                                                <div className="text pl-3">
                                                    <p><span>Website:</span> <a href="#">puneetmishra.com</a></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div style={{ width: '100%', height: '500px' }}>
                <iframe
                    src="https://www.google.com/maps?q=Plot+No+83+Vijay+Vihar+Bhubaneswar&output=embed"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    width="100%"
                    min-vh="100"
                    height="100%"
                    title="Office Map"
                ></iframe>
            </div>
            <Signup />
        </div>
    )
}
export default Contact
