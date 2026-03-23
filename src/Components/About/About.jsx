import React from 'react'
import aboutimg from '../../assets/Image/Slider.jpg'
import AutoCounter from '../AutoCounter/AutoCounter'
import AutoCounter2 from '../AutoCounter/AutoCounter2'
import AutoCounter3 from '../AutoCounter/AutoCounter3'
import AutoCounter4 from '../AutoCounter/AutoCounter4'
import Testimony from '../Testimony/Testimony'
import Faqsection from '../Faq/Faq._temp';
import { Link } from 'react-router-dom'
import Signup from '../SignUP/Signup';
import './About.css';
import Typewriter from 'typewriter-effect';
const About = () => {
    return (
        <div>
            <section className="hero-wrap hero-wrap-2" style={{
                backgroundImage: `url(${aboutimg})`, backgroundPosition: 'Center', backgroundSize: 'cover',
            }} data-stellar-background-ratio="0.5">
                <div className="overlay"></div>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-end">
                        <div className="col-md-9  pb-5">
                            <p className="breadcrumbs mb-2">
                                <span className="mr-2">
                                    <Link to="/">Home</Link>
                                </span>/ <span>About Us</span></p>
                            <h1 className="mb-0 bread">About Us</h1>
                        </div>
                    </div>
                </div>
            </section >
            <section className="ftco-section ftco-no-pt bg-primary-subtle">
                <div className="container">
                    <div className="row d-flex no-gutters">
                        <div className="col-md-6 d-flex">
                            <div className="img img-video d-flex align-self-stretch align-items-center justify-content-center justify-content-md-center mb-4 mb-sm-0" 
                            data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000"
                            style={{ backgroundImage: `url(${aboutimg})` }}>
                            </div>
                        </div>
                        <div className="col-md-6 pl-md-5 py-md-5">
                            <div className="heading-section pl-md-4 pt-md-5">
                                <span className="subheading"> 
                                    <Typewriter options={{
                                        strings:["Welcome to Thyo Softech pvt. ltd."],autoStart:true,loop:true,
                                    }}/>
                                </span>
                                <h2 className="mb-4 fw-light">
                                    We Are the Best
                                </h2>
                                <p>THYO Softech Pvt. Ltd. is a forward‑thinking technology company dedicated to delivering innovative digital solutions that help businesses grow. We specialize in end‑to‑end software development, including web applications, mobile apps, custom software solutions, and UI/UX design — all tailored to meet our clients’ unique needs.</p>
                                <p>With a focus on quality, reliability, and customer success, THYO Softech partners with businesses of all sizes to transform ideas into scalable digital products. Our team combines deep technical expertise with creative problem‑solving to deliver solutions that empower businesses in today’s competitive digital landscape.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="counter-section py-2 bg-primary-subtle">
                <div className="container">
                    <div className="row text-center">

                        <div className="col-12 col-sm-6 col-lg-3">
                            <AutoCounter />
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <AutoCounter2 />
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <AutoCounter3 />
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <AutoCounter4 />
                        </div>

                    </div>
                </div>
            </section>
            <section>
                <Testimony />
                <Faqsection />
            </section>
            <Signup />

        </div >
    )
}

export default About
