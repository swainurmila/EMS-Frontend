import { Star } from "@mui/icons-material";
import React from "react";
import Slider from "react-slick";
import { Col, Container, Row } from "reactstrap";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

const testimonials = [
    { id: 1, name: "Kasturi Parida", image: "https://randomuser.me/api/portraits/women/44.jpg", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 2, name: "Sachin Das", image: "https://randomuser.me/api/portraits/men/45.jpg", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 3, name: "Priya Sharma", image: "https://randomuser.me/api/portraits/women/46.jpg", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 4, name: "Rahul Verma", image: "https://randomuser.me/api/portraits/men/47.jpg", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 5, name: "Anjali Sen", image: "https://randomuser.me/api/portraits/women/48.jpg", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
];

function TestimonialCarousel() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 600,
        slidesToShow: 2, // Show 2 items at a time
        slidesToScroll: 1, // Scroll 1 item at a time
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "ease-in-out",
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2, slidesToScroll: 1 },
            },
            {
                breakpoint: 600,
                settings: { slidesToShow: 1, slidesToScroll: 1 },
            },
        ],
    };

    return (

        <React.Fragment>

            <Container className="testimonial_container">
                <Row>
                    <Col md='4' className="testimonial_heading">
                        <h2>Testimonials</h2>
                        <p>Satisfied Users Over The Globe</p>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard </p>
                    </Col>
                    <Col md='8'>
                        <div className="slider-container">

                            <Slider {...settings}>
                                {testimonials.map((item) => (
                                    <div className="testimonial-card">
                                        <div className="header">
                                            <img src={item.image} alt={item.name} className="profile-img" />
                                            <div className="user-info">
                                                <h5>{item.name}</h5>
                                                <div className="stars">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className="star" />
                                                    ))}
                                                </div>
                                            </div>
                                            <span className="quote-icon" >„</span>
                                        </div>
                                        <p className="testimonial-text">{item.text}</p>
                                    </div>

                                ))}
                            </Slider>
                        </div>
                    </Col>
                </Row>
            </Container>

        </React.Fragment>
    );
}

export default TestimonialCarousel;


