import React from 'react'
import TypeWriter from 'typewriter-effect'
import './SignUp.css';
const Signup = () => {
    return (
        <div>
            <section className="ftco-section ftco-no-pb ftco-no-pt bg-secondary">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-7 d-flex align-items-center">
                            <h2 className="mb-3 mb-sm-0 fw-bold" >
                                    <TypeWriter
                                        options={{
                                            strings: ['Turn Your Ideas into Success with us.'],
                                            autoStart: true,
                                            loop: true,
                                        }}
                                    />
                                </h2>
                        </div>
                        <div className="col-md-5 d-flex align-items-center">
                            <form className="subscribe-form">
                                <div className="form-group d-flex"> 
                                    <div data-aos="fade-left">
                                    <input type="text" className="form-control" placeholder="Enter email address" required />
                                    </div>
                                    <input type="submit" value="Subscribe" className="submit px-3" />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Signup
