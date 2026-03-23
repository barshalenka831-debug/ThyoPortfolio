import './Service.css'
import '../Navbar/Navbar.css'
import Serimg from '../../assets/Image/services.jpg'
import AutoCounter from '../AutoCounter/AutoCounter';
import AutoCounter2 from '../AutoCounter/AutoCounter2';
import AutoCounter3 from '../AutoCounter/AutoCounter3';
import AutoCounter4 from '../AutoCounter/AutoCounter4';
import 'bootstrap/dist/css/bootstrap.min.css';
import Testimony from '../Testimony/Testimony';
import Typewriter from 'typewriter-effect';
import Faq from '../Faq/Faq._temp';
import News from '../News/News';
import Signup from '../SignUP/Signup'
import AOS from 'aos';
import 'aos/dist/aos.css';
import BgVideo from '../../assets/Video/bgvdo.mp4'
const Service = () => {
    AOS.init({
        duration: 1500,
        easing: 'linear',
        once: true,
    });
    return (
        <div>
            <section className="ftco-section ftco-no-pt service-bg">
                <video
                    className="bg-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src={BgVideo} type="video/mp4" />
                </video>
                <div className="container">
                    <div className="row d-flex no-gutters">
                        <div className="col-md-6 d-flex">
                            <div
                                className="img img-video d-flex align-self-stretch align-items-center justify-content-center"
                                data-aos="zoom-in"
                                style={{ backgroundImage: `url(${Serimg})` }}
                            >
                                <div className='overlay'>
                                    <div className='texts'>
                                        <i className='fa-brands fa-facebook'></i>
                                        <i className='fa-brands fa-instagram'></i>
                                        <i className='fa-brands fa-twitter'></i>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className="col-md-6 pl-md-5 py-md-5" data-aos="fade-down"
                            data-aos-easing="linear"
                            data-aos-duration="1500">
                            <div className="heading-section pl-md-4 pt-md-5" >
                                <span className="subheading">
                                    <Typewriter options={{ strings: ["Welcome to Thyo Softech pvt. ltd."], autoStart: true, loop: true, }} />
                                </span>
                                <h2 className="mb-4">We Are the Best </h2>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><i className="fa-solid fa-laptop-code"></i></div>
                                <div className="text ps-4">
                                    <h4>Website Design</h4>
                                    <p>We have Experienced Team of Developers.We Use Innovative Ideas skills and Latest Designing tools to convert our ideas into Professional Designs.</p>
                                </div>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><i className="fa-solid fa-desktop"></i></div>
                                <div className="text ps-4">
                                    <h4>Software Development</h4>
                                    <p>THYO (To Help You Out) India's best software development company that focuses on highly qualitative, cost -effective software development.
                                    </p>
                                </div>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><i className="fa-solid fa-mobile-screen-button"></i></div>
                                <div className="text ps-4">
                                    <h4>Mobile Application</h4>
                                    <p>Digital marketing is the success mantra. In recent time digital marketing has opened a whole new pathway for conducting the businesse online.
                                    </p>
                                </div>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><i className="fa-solid fa-pen-nib"></i></div>
                                <div className="text ps-4">
                                    <h4>Graphic Design
                                    </h4>
                                    <p>THYO (To Help You Out) believes in rendering quality logo design services packed with creativity, dedication, and perfection.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
            <section className="ftco-section bg-light pt-2" data-aos="fade-down"
                data-aos-easing="linear"
                data-aos-duration="1500">
                <div className="container area">
                    <div className="row">
                        <div className="col-12 col-md-6 col-lg-3 d-flex services px-4 mb-4">
                            <div className="d-block text-center text">
                                <div className="icons d-flex me-2 justify-content-center align-items-center">
                                    <i className="fa-solid fa-laptop-code fa-2x "></i>
                                </div>
                                <h3 className="heading">Website Design</h3>
                                <p>We have Experienced Team of Developers.We Use Innovative Ideas skills and Latest Designing tools to convert our ideas into Professional Designs.</p>
                            </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-3 d-flex services px-4 mb-4">
                            <div className="d-block text-center text">
                                <div className="icons d-flex me-2 justify-content-center align-items-center">
                                    <i className="fa-solid fa-file-invoice-dollar fa-2x"></i>
                                </div>
                                <h3 className="heading">E-commerce Web Development</h3>
                                <p>E-commerce is now a days become more and more common these days and many traditional business now a days showing presence online.</p>
                            </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-3 d-flex services px-4 mb-4">
                            <div className="d-block text-center text">
                                <div className="icons d-flex me-2 justify-content-center align-items-center">
                                    <i className="fa-solid fa-chart-line fa-2x  "></i>
                                </div>
                                <h3 className="heading">SEO/Digital Marketing
                                </h3>
                                <p>THYO (To Help You Out) providing Naples SEO services as well as a wealth of additional services to clients.</p>
                            </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-3 d-flex services px-4 mb-4">
                            <div className="d-block text-center text">
                                <div className="icons d-flex me-2 justify-content-center align-items-center">
                                    <i className="fa-solid fa-rocket fa-2x "></i>
                                </div>
                                <h3 className="heading">Software Development</h3>
                                <p>THYO (To Help You Out) providing Naples SEO services as well as a wealth of additional services to clients.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <section className="counter-section py-2 bg-primary-subtle">
                <div className="container ">
                    <div className="row text-center ">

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
            </section>
            <section>
                <Faq />
                <News />
                <Signup />
           
            </section>
        </div >
    )
}

export default Service
