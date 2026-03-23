import React from "react";
import './Slider.css'
import slider from "../../assets/Image/Slider.jpg";
import slider1 from "../../assets/Image/Slider-1.jpg";
import slider2 from "../../assets/Image/Slider-2.jpg";
const Slider = () => {
    return (
        <div
            id="heroSlider"
            className="carousel carousel-fade"
            data-bs-ride="carousel"
            data-bs-touch="true"
            data-bs-interval="3000"
        >

            {/* Indicators */}
            <div className="carousel-indicators">
                <button data-bs-target="#heroSlider" data-bs-slide-to="0" className="active"></button>
                <button data-bs-target="#heroSlider" data-bs-slide-to="1"></button>
                <button data-bs-target="#heroSlider" data-bs-slide-to="2"></button>
            </div>

            {/* Slides */}
            <div className="carousel-inner">

                {/* Slide 1 */}
                <div className="carousel-item active">
                    <img src={slider} className=" hero-img img-fluid" alt="slide" />
                    <div className="hero-overlay"></div>
                    <div className="carousel-caption d-flex flex-column justify-content-center align-items-center text-center">
                        <h2 className="hero-subtitle">Hello I'm</h2>
                        <h1 className="hero-title">Puneet Mishra</h1>
                        <p className="hero-text">
                            Founder and CEO Of THYO Softech Pvt. Ltd. <br />
                        We specialize in Website Development, Software Development, Application Development, and
                        Digital Marketing <br/>to help your  business grow.We have Experienced Team of Developers.</p>
                        <button className="btn-contact mt-3">Contact Me</button>
                    </div>
                </div>

                {/* Slide 2 */}
                <div className="carousel-item">
                    <img src={slider1} className="hero-img" alt="slide" />
                    <div className="hero-overlay"></div>

                    <div className="carousel-caption">
                        <h2>Hello I'm</h2>
                        <h1>Puneet Mishra</h1>
                        <p>Founder and CEO Of THYO Softech Pvt. Ltd.</p>
                    </div>
                </div>

                {/* Slide 3 */}
                <div className="carousel-item">

                    <img src={slider2} className="d-block w-100 hero-img" alt="slide" />
                    <div className="hero-overlay"></div>

                    <div className="carousel-caption d-flex flex-column justify-content-center">
                        <h2>Hello I'm</h2>
                        <h1>Puneet Mishra</h1>
                        <p>Founder and CEO Of THYO Softech Pvt. Ltd.</p>
                    </div>
                </div>

            </div>

            {/* Controls */}
            <button type="button" className="carousel-control-prev" data-bs-target="#heroSlider" data-bs-slide="prev">
                <span className="carousel-control-prev-icon"></span>
            </button>

            <button type="button" className="carousel-control-next" data-bs-target="#heroSlider" data-bs-slide="next">
                <span className="carousel-control-next-icon"></span>
            </button>

        </div>
    );
};

export default Slider;
