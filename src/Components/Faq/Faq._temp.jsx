import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import meeting from "../../assets/Image/meeting.jpeg";
import puneet1 from "../../assets/Image/puneet_mishra5.jpeg";
import "./faq.css";

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "What services does THYO Softech offer?",
            answer: (
                <ol>
                    <li>Web application development</li>
                    <li>Mobile app development (iOS & Android)</li>
                    <li>Custom software solutions</li>
                    <li>E‑commerce platform development</li>
                    <li>UI/UX design and prototyping</li>
                </ol>
            ),
        },
        {
            question: "How does THYO Softech ensure quality?",
            answer: (
                <ol>
                    <li>Requirement analysis and planning</li>
                    <li>Agile development cycles</li>
                    <li>Continuous testing and quality checks</li>
                    <li>Code reviews and security audits</li>
                    <li>User acceptance testing.</li>
                </ol>
            ),
        },
        {
            question: "What technologies does THYO Softech use?",
            answer: (
                <ol className="">
                    <li>Frontend: React.js, Angular, Vue.js</li>
                    <li>Backend: Node.js, Express, PHP (Laravel), Python (Django)</li>
                    <li>Mobile: React Native, Flutter</li>
                    <li>Databases: MySQL, PostgreSQL, MongoDB</li>
                    <li>Cloud & DevOps: AWS, Azure, Docker</li>
                </ol>
            ),
        },
        {
            question: "Can THYO Softech handle international projects?",
            answer: (
                <p>Absolutely! We work with clients globally and are well‑versed in managing remote communication, time zones, and global requirements to deliver successful projects.
                </p>
            ),
        },
    ];

    return (
        <section className="faq-section ">
            <div className="container">
                <div className="row">

                    {/* LEFT IMAGES */}
                    <div className="col-lg-6" data-aos="zoom-out-right">
                        <div className="faq-images w-100">
                            <div
                                className="faq-image faq-image-main"
                                style={{ backgroundImage: `url(${puneet1})` }}
                            ></div>
                            <div
                                className="faq-image faq-image-secondary"
                                style={{ backgroundImage: `url(${meeting})` }}
                            ></div>
                        </div>
                    </div>

                    {/* RIGHT FAQ */}
                    <div className="col-lg-6 ps-lg-5" data-aos="fade-down"
                    data-aos-easing="linear"
                    data-aos-duration="1500">
                        <div className="faq-heading">
                            <span className="faq-subtitle">FAQs</span>
                            <h2 className="faq-title">Frequently Asked Questions</h2>
                            <p className="text-p">THYO Softech Pvt. Ltd. is a technology services company that specializes in delivering innovative digital solutions, including web and mobile application development, custom software solutions, UI/UX design, and IT consulting.</p>

                        </div>

                        <div className="faq-list">
                            {faqs.map((faq, index) => (
                                <div className="faq-item" key={index}>
                                    <button
                                        className={`faq-question ${activeIndex === index ? "faq-active" : ""
                                            }`}
                                        onClick={() => toggleFAQ(index)}
                                    >
                                        <span>{faq.question}</span>
                                        <i
                                            className={`fa-solid fa-chevron-down faq-arrow ${activeIndex === index ? "faq-arrow-open" : ""
                                                }`}
                                        ></i>
                                    </button>

                                    {activeIndex === index && (
                                        <div className="faq-answer text">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;
