import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./Testimony.css";
import puneet from "../../assets/Image/puneet_mishra.jpg";
import neha from "../../assets/Image/neha.jpg";
import anil from "../../assets/Image/anil_kumar.jpg";
import deepak from "../../assets/Image/deepak_kumar.jpg";
import raj from "../../assets/Image/raj.jpeg";
import nishi from "../../assets/Image/nishi.jpg";
import manoj from "../../assets/Image/manoj.jpeg";

const testimonies = [
    {
        img: puneet,
        name: "Puneet Mishra",
        position: "Founder & Managing Director",
        text: "As Managing Director, I drive transformative growth through visionary leadership and hands-on expertise."
    },
    {
        img: neha,
        name: "Nalini Jha",
        position: "Director",
        text: "Shapes strategy, ensures governance, and leads teams with accountability and integrity and vision."
    },
    {
        img: anil,
        name: "Anil Kumar Champati",
        position: "Project Manager",
        text:"Plans and delivers projects on time and within budget through effective resource and stakeholder management."
    },
    {
        img: deepak,
        name: "Deepak Kumar",
        position: "Android Developer",
        text: "Builds and maintains high-quality Android applications, focusing on performance, scalability, and user-friendly mobile experiences."
    },
    {
        img: raj,
        name: "Raj Krishna Sahoo",
        position: "Web Developer",
        text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

    },
    {
        img: nishi,
        name: "Nishi Kumari",
        position: "Web Developer",
        text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

    },
    {
        img: manoj,
        name: "Manoj Kumar Panda",
        position: "Web Developer",
        text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

    },
];

const Testimony = () => {
    return (
        <>
            <section className="testimony-section">
                <div className="container ">
                    <div className="row justify-content-center mb-5">
                        <div className="col-md-7 text-center testimony-sections">
                            <span className="subheading">TESTIMONIES</span>
                            <h2 className="heading">Happy Clients &amp; Feedbacks</h2>
                        </div>
                    </div>

                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={3}
                        autoplay={{ delay: 3000 }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 }
                        }}
                    >
                        {testimonies.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="quote-icon" >
                                    <i className="fa-solid fa-quote-left"></i>
                                </div>
                                <div className="testimony-card">

                                    <p className="text">{item.text}
                                    </p>

                                    <div className="user d-flex align-items-center">
                                        <div
                                            className="user-img"
                                            style={{ backgroundImage: `url(${item.img})` }}
                                        ></div>
                                        <div className="ps-3">
                                            <p className="name">{item.name}</p>
                                            <span className="position">{item.position}</span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </>

    );
};

export default Testimony;
