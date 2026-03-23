import './Team.css';
import puneet from "../../assets/Image/puneet_mishra.jpg";
import neha from "../../assets/Image/neha.jpg";
import anil from "../../assets/Image/anil_kumar.jpg";
import deepak from "../../assets/Image/deepak_kumar.jpg";
import raj from "../../assets/Image/raj.jpeg";
import nishi from "../../assets/Image/nishi.jpg";
import barsha from "../../assets/Image/barsha.jpeg";
import soumya from "../../assets/Image/soumyaimage.jpg";
import rajesh from "../../assets/Image/rajesh.jpg";
import rabiranjan from "../../assets/Image/rabiranjan-android.jpeg";
import anita from "../../assets/Image/anita.jpeg";
const newsData = [
  {
    img: puneet,
    name: "Puneet Mishra",
    position: "Founder & Managing Director",
    text: "As a Managing Director, I have spearheaded transformative growth and strategic innovation.I combines visionary leadership with hands-on operational expertise to drive unprecedented success."
  },
  {
    img: neha,
    name: "Nalini Jha",
    position: "Director",
    text: "Plays a key role in shaping company strategy, ensuring governance, and guiding teams to achieve organizational goals with accountability and integrity."
  },
  {
    img: anil,
    name: "Anil Kumar Champati",
    position: "Project Manager",
    text: "Plans, coordinates, and delivers projects on time and within budget by managing resources, timelines, and stakeholder expectations effectively."
  },
  
  {
    img: raj,
    name: "Raj Krishna Sahoo",
    position: "Web Developer",
    text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

  },
  
  {
    img: soumya,
    name: "Soumya Ranjan Nayak",
    position: "Fullstack Developer",
    text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

  },
  {
    img: rabiranjan,
    name: "Rabi Ranjan Ray",
    position: "Android/IOS Developer",
    text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

  },

  {
    img: barsha,
    name: "Barsha Priyadarsini Lenka",
    position: "Web Developer",
    text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

  },
  {
    img: anita,
    name: "Anita Mallik",
    position: "Marketing Executive",
    text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

  },
  {
    img: rajesh,
    name: "Rajesh Nayak",
    position: "Office Helper",
    text: "Develops, and maintains responsive websites and web applications, ensuring performance, usability, and a seamless user experience."

  },
];
const Team = () => {
  return (
    <section className="ftco-section news-section bg-primary-subtle">
      <div className="container">
        <div className="row justify-content-center pb-5 mb-3">
          <div className="col-md-7 heading-section text-center">
            <span className="subheading">Our Team</span>
            <h2>Meet Our Professionals</h2>
          </div>
        </div>
        <div className="row" data-aos="fade-up-right"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="2000">
          {newsData.map((item, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="team-card">
                {/* IMAGE */}
                <div className="team-image-wrapper">
                  <img src={item.img} alt={item.name} className="team-image" />

                  {/* SOCIAL ICONS */}
                  <div className="team-overlay">
                    <a href="https://www.facebook.com/" className="team-icon" aria-label="Facebook">
                      <i className="fa-brands fa-facebook-f"></i>
                    </a>
                    <a href="https://www.instagram.com/" className="team-icon" aria-label="Instagram">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="https://www.twitter.com/" className="team-icon" aria-label="Instagram">
                      <i className="fa-brands fa-twitter"></i>
                    </a>
                  </div>
                </div>
                {/* CONTENT */}
                <div className="team-content">
                  <h3 className="team-name">{item.name}</h3>
                  <span className="team-position">{item.position}</span>
                  <p className="team-desc">{item.text}</p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section >
  );
};

export default Team
