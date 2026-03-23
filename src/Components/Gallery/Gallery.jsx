import React from 'react'
import aboutimg from '../../assets/Image/Slider.jpg'
import News from '../News/News'
import News1 from '../News/News1'
import './Gallery.css'
import Signup from '../SignUP/Signup'
import { Link } from 'react-router-dom'

const Gallery = () => {
    return (
        <div id="class">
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
                                </span>/ <span>Gallery</span></p>
                            <h1 className="mb-0 bread">Gallery</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className='newsheading'>
                <News1 />
                <div className="row mt-5">
                    <div className="col text-center newsheading1">
                        <div className="block-27">
                            <ul>
                                <li><a href="#">&lt;</a></li>
                                <li className="active"><span>1</span></li>
                                <li><a href="#">2</a></li>
                                <li><a href="#">3</a></li>
                                <li><a href="#">4</a></li>
                                <li><a href="#">5</a></li>
                                <li><a href="#">&gt;</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <Signup />

        </div>
    )
}

export default Gallery;
