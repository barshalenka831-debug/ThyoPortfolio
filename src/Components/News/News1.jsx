import React from "react";
import "./News.css";
import pn from "../../assets/Image/puneet_mishra4.jpeg";
import pn1 from "../../assets/Image/puneet_mishra5.jpeg";
import News4 from "../../assets/Image/News4.jpg";
import News5 from "../../assets/Image/News5.jpeg";
import News6 from "../../assets/Image/News6.jpeg";
import News7 from "../../assets/Image/News7.jpeg";
import News8 from "../../assets/Image/News8.jpeg";
import News9 from "../../assets/Image/News9.jpeg";
import News10 from "../../assets/Image/News10.jpeg";
import News11 from "../../assets/Image/News11.jpeg";
import News12 from "../../assets/Image/News12.jpeg";
import News13 from "../../assets/Image/meeting.jpeg";
import News14 from "../../assets/Image/News15.jpg";
import News15 from "../../assets/Image/News16.jpeg";
import News16 from "../../assets/Image/News17.jpeg";
import News17 from "../../assets/Image/News18.jpeg";
import News18 from "../../assets/Image/News19.jpeg";
import News19 from "../../assets/Image/News20.jpeg";
import News20 from "../../assets/Image/News21.jpg";
import News21 from "../../assets/Image/News.jpg";
import News22 from "../../assets/Image/News14.jpg";
import Slider from "../../assets/Image/Slider.jpg";
import Slider1 from "../../assets/Image/Slider-1.jpg";
import Slider2 from "../../assets/Image/Slider-2.jpg";
const newsData = [
    {
        img: Slider,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: Slider1,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: Slider2,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
     {
        img: pn,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: pn1,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News4,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News5,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News6,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News7,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News8,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News9,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News10,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News11,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News12,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News13,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News14,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News15,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News16,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News17,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News18,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News19,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News20,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News21,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News22,
        date: "March 31, 2025",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },


];

const Newss = () => {
    return (
        <section className="news-sections">
            <div className="container" data-aos="fade-up-right"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="2000">
                <div className="row">
                    {newsData.map((item, index) => (
                        <div className="col-md-4 d-flex" key={index}>
                            <div className="blog-entry align-self-stretch">
                                <div
                                    className="block-20 rounded"
                                    style={{ backgroundImage: `url(${item.img})` }}
                                ></div>

                                <div className="text p-4">
                                    <div className="meta mb-2">
                                        <div>{item.date}</div>
                                        <div>{item.author}</div>
                                        <div className="meta-chat">
                                            <span className="fa fa-comment"></span> {item.comments}
                                        </div>
                                    </div>

                                    <h3 className="heading">{item.title}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Newss;
