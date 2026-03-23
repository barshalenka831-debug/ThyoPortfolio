import React from "react";
import News1 from "../../assets/Image/News.jpg";
import News2 from "../../assets/Image/News1.jpg";
import News3 from "../../assets/Image/News3.jpeg";

const newsData = [
    {
        img: News1,
        date: "March 31, 2020",
        author: "Admin",
        comments: 3,
        title:
            "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News2,
        date: "March 31, 2020",
        author: "Admin",
        comments: 3,
        title:
            "Even the all-powerful Pointing has no control about the blind texts",
    },
    {
        img: News3,
        date: "March 31, 2020",
        author: "Admin",
        comments: 3,
        title: "Even the all-powerful Pointing has no control about the blind texts",
    },
];

const News = ({ showHeading = true }) => {
    return (
        <section className="ftco-section news-section">
            <div className="container">
                {showHeading && (
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-sections text-center">
                            <span className="subheading">News &amp; Blog</span>
                            <h2>Latest news from our blog</h2>
                        </div>
                    </div>
                )}
                <div className="row "  data-aos="flip-up"
                    data-aos-easing="ease-out-cubic"
                    data-aos-duration="2000">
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

export default News;
