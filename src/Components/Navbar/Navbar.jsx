import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './Navbar.css'
import { useRef, useState } from "react";
import { NavLink } from 'react-router-dom';
function Navbar() {
  const [showTeam, setShowTeam] = useState(false);
  const [showService, setShowService] = useState(false);
  const togglerRef = useRef(null);
  const closeNavbar = () => {
    if (window.innerWidth < 992 && togglerRef.current) {
      togglerRef.current.click();
    }
  };
  return (
    <div>
      <div className="wrap">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="bg-wrap">
                <div className="row">
                  <div className=" col-6 col-md-6 d-flex align-items-center" data-aos="flip-left">
                    <p className="mb-0 phone pl-md-2">
                      <a href="#" className="mr-2"><span className="fa fa-phone mr-1"></span>+91 9937372528</a>
                      <a href="#" className='email-link'><span className="fa fa-paper-plane mr-1"></span>er.puneet20@gmail.com</a>
                    </p>
                  </div>
                  <div className="col-6 col-md-6 d-flex justify-content-end justify-content-md-end mobile-icon " data-aos="fade-In"
                    data-aos-easing="linear"
                    data-aos-duration="1500">
                    <div className="social-media">
                      <p className="mb-0 d-flex">
                        <a href="https://www.facebook.com/" target='_blank' className="d-flex align-items-center justify-content-center"><span className="fa-brands fa-facebook"><i className="sr-only">Facebook</i></span></a>
                        <a href="https://www.twitter.com/" target='_blank' className="d-flex align-items-center justify-content-center"><span className="fa-brands fa-twitter"><i className="sr-only">Twitter</i></span></a>
                        <a href="https://www.instagram.com/" target='_blank' className="d-flex align-items-center justify-content-center"><span className="fa-brands fa-instagram"><i className="sr-only">Instagram</i></span></a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav className="navbar navbar-expand-lg navbar-light bg-dark ftco-navbar-light" id="ftco-navbar">
        <div className="container">
          <a className="navbar-brand" href="#">Puneet Mishra </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#ftco-nav"
            aria-controls="ftco-nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
            ref={togglerRef}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="ftco-nav">
            <ul className="navbar-nav m-auto">
              <li className="nav-item ">
                <NavLink to="/" className="nav-link" onClick={closeNavbar}>Home</NavLink>
              </li>
              <li
                className="nav-item dropdown"
                onMouseEnter={() => window.innerWidth >= 992 && setShowTeam(true)}
                onMouseLeave={() => window.innerWidth >= 992 && setShowTeam(false)}
              >
                <NavLink to="/About"
                  className={`nav-link dropdown-toggle ${showTeam ? 'arrow-open' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (window.innerWidth < 992) {
                      setShowTeam(!showTeam);
                      setShowService(false);
                    }
                  }}
                >
                  About
                </NavLink>
                {showTeam && (
                  <ul className="dropdown-menu show animated-dropdown">
                    <li>
                      <NavLink
                        to="/About"
                        className="dropdown-item"
                        onClick={closeNavbar}
                      >
                        <i className="fa fa-building me-2"></i> About Company
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/"
                        className="dropdown-item"
                        onClick={closeNavbar}
                      >
                        <i className="fa fa-user-tie me-2"></i> Founder
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/team"
                        className="dropdown-item"
                        onClick={closeNavbar}
                      >
                        <i className="fa fa-users me-2"></i> Team
                      </NavLink>
                    </li>
                  </ul>
                )}

              </li>
              <li className="nav-item dropdown"
                onMouseEnter={() => window.innerWidth >= 992 && setShowService(true)}
                onMouseLeave={() => window.innerWidth >= 992 && setShowService(false)}>
                <a
                  href="#"
                  className={`nav-link dropdown-toggle ${showService ? 'arrow-open' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (window.innerWidth < 992) {
                      setShowService(!showService);
                      setShowTeam(false);
                    }
                  }}
                >
                  Services
                </a>
                {showService && (
                  <ul className="dropdown-menu show animated-dropdown">
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar} >
                        <i className="fa-solid fa-laptop-code"></i> Website Development</NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/"
                        className="dropdown-item"
                        onClick={closeNavbar}
                      >
                        <i className="fa-solid fa-desktop"></i> Software Development</NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-mobile-screen-button"></i> Mobile Application</NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-pen-nib"></i> Graphics Design
                      </NavLink>
                    </li>
                    <li>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-camera-retro"></i> CCTV Installation</NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-camera-retro"></i> SEO/Digital Marketing
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-rectangle-xmark"></i>
                        Ecommerce Website Solutions
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-window-restore"></i>
                        Landing Page Design
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-database"></i>
                        Website Maintenance & Support
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-camera-retro"></i>
                        Shopify Development
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-layer-group"></i>
                        Reliable Domain & Hosting Solutions
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-camera-retro"></i>
                        Business Software Solutions
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/" className="dropdown-item" onClick={closeNavbar}>
                        <i className="fa-solid fa-file-code"></i>
                        CRM & ERP Development
                      </NavLink>
                    </li>
                  </ul>
                )}
              </li>
              <li className="nav-item">
                <NavLink to="/team" className="nav-link" onClick={closeNavbar}>Team</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gallery" className="nav-link" onClick={closeNavbar}>Gallery</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link" onClick={closeNavbar}>Contact</NavLink>
              </li>
            </ul>
          </div>
        </div >
      </nav >
    </div >
  )
}
export default Navbar
