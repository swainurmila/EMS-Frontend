import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Col, Container, Row, Button, Card } from 'reactstrap'
import FilterCard from './FilterCard';
import EventCard from '../home/EventCard';


import users2 from '../../assets/images/avatars/02.png'
import ems_event1 from '../../assets/images/products/ems_event1.png'
import ems_event2 from '../../assets/images/products/ems_event2.png'
import ems_event3 from '../../assets/images/products/ems_event3.jpg'
import ems_event4 from '../../assets/images/products/ems_event4.jpg'
import ems_event5 from '../../assets/images/products/ems_event5.jpg'
import ems_event6 from '../../assets/images/products/ems_event6.png'
import { Close } from '@mui/icons-material';

const eventData = [
    { "id": 1, "image": ems_event1, "organizerImage": users2, "organizerName": "Prime Organizer", "organizerType": "Wedding Planner", "rating": "4.5", "reviews": "500", "location": "XIMB Square, Nandankanan Rd, near S...", "price": "2,00,000", "available": true },
    { "id": 2, "image": ems_event2, "organizerImage": users2, "organizerName": "Elite Events", "organizerType": "Corporate Planner", "rating": "4.8", "reviews": "620", "location": "Connaught Place, New Delhi", "price": "1,50,000", "available": true },
    { "id": 3, "image": ems_event3, "organizerImage": users2, "organizerName": "Grand Celebrations", "organizerType": "Birthday & Parties", "rating": "4.2", "reviews": "300", "location": "MG Road, Bangalore", "price": "90,000", "available": false },
    { "id": 4, "image": ems_event4, "organizerImage": users2, "organizerName": "Royal Weddings", "organizerType": "Luxury Weddings", "rating": "4.9", "reviews": "850", "location": "Marine Drive, Mumbai", "price": "3,00,000", "available": true },
    { "id": 5, "image": ems_event5, "organizerImage": users2, "organizerName": "Party People", "organizerType": "Casual & Clubbing Events", "rating": "4.6", "reviews": "400", "location": "Banjara Hills, Hyderabad", "price": "80,000", "available": true },
    { "id": 6, "image": ems_event6, "organizerImage": users2, "organizerName": "Conference Masters", "organizerType": "Business Conferences", "rating": "4.3", "reviews": "350", "location": "Cyber Hub, Gurgaon", "price": "1,20,000", "available": false },
    { "id": 7, "image": ems_event1, "organizerImage": users2, "organizerName": "Festival Frenzy", "organizerType": "Music & Festivals", "rating": "4.7", "reviews": "780", "location": "Goa Beach, Goa", "price": "2,50,000", "available": true },
    { "id": 8, "image": ems_event2, "organizerImage": users2, "organizerName": "Thematic Events", "organizerType": "Theme Parties", "rating": "4.1", "reviews": "320", "location": "Brigade Road, Bangalore", "price": "95,000", "available": true },
    { "id": 9, "image": ems_event3, "organizerImage": users2, "organizerName": "Event Extravaganza", "organizerType": "Multi-Purpose Events", "rating": "4.6", "reviews": "670", "location": "MG Road, Pune", "price": "1,80,000", "available": true },
    { "id": 10, "image": ems_event4, "organizerImage": users2, "organizerName": "Luxury Affairs", "organizerType": "High-End Weddings", "rating": "4.9", "reviews": "920", "location": "South Extension, Delhi", "price": "3,50,000", "available": true },
    { "id": 11, "image": ems_event5, "organizerImage": users2, "organizerName": "Magical Moments", "organizerType": "Birthday & Special Events", "rating": "4.3", "reviews": "410", "location": "Park Street, Kolkata", "price": "1,10,000", "available": false },
    { "id": 12, "image": ems_event6, "organizerImage": users2, "organizerName": "The Wedding People", "organizerType": "Wedding Planning", "rating": "4.5", "reviews": "530", "location": "Juhu Beach, Mumbai", "price": "2,80,000", "available": true },
    { "id": 13, "image": ems_event1, "organizerImage": users2, "organizerName": "Corporate Connect", "organizerType": "Corporate Events", "rating": "4.4", "reviews": "490", "location": "Whitefield, Bangalore", "price": "1,40,000", "available": true },
    { "id": 14, "image": ems_event2, "organizerImage": users2, "organizerName": "Fashion Fiesta", "organizerType": "Fashion Shows", "rating": "4.7", "reviews": "730", "location": "Connaught Place, Delhi", "price": "2,30,000", "available": true },
    { "id": 15, "image": ems_event3, "organizerImage": users2, "organizerName": "Startup Summits", "organizerType": "Startup & Tech Events", "rating": "4.2", "reviews": "350", "location": "BKC, Mumbai", "price": "1,60,000", "available": false },
    { "id": 16, "image": ems_event4, "organizerImage": users2, "organizerName": "Foodies Delight", "organizerType": "Food Festivals", "rating": "4.8", "reviews": "880", "location": "Sector 29, Gurgaon", "price": "1,20,000", "available": true },
    { "id": 17, "image": ems_event5, "organizerImage": users2, "organizerName": "Photography Hub", "organizerType": "Photography Events", "rating": "4.5", "reviews": "600", "location": "Chandni Chowk, Delhi", "price": "90,000", "available": true },
    { "id": 18, "image": ems_event6, "organizerImage": users2, "organizerName": "Sports Mania", "organizerType": "Sports Events", "rating": "4.9", "reviews": "910", "location": "Salt Lake Stadium, Kolkata", "price": "2,70,000", "available": true },
    { "id": 19, "image": ems_event1, "organizerImage": users2, "organizerName": "Dance Fiesta", "organizerType": "Dance Competitions", "rating": "4.6", "reviews": "480", "location": "Powai, Mumbai", "price": "1,10,000", "available": false },
    { "id": 20, "image": ems_event2, "organizerImage": users2, "organizerName": "Art & Craft Fair", "organizerType": "Art Exhibitions", "rating": "4.3", "reviews": "420", "location": "Indiranagar, Bangalore", "price": "1,90,000", "available": true }
];



const ServiceDecoration = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(eventData.length / 9);

    const startIndex = (currentPage - 1) * 9;
    const paginatedEvents = eventData.slice(startIndex, startIndex + 9);

    const handlePrev = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <React.Fragment>
            <section className='section_service banner'>
                <Container className='container_service'>
                    <Row>
                        <Col md='12'>
                            <h4 className='service_heading'>Get the Best Service at <br /> Your Fingertips</h4>
                            <p className='service_para'>
                                Easily access top-quality services with a seamless booking experience, ensuring <br />convenience, reliability, and efficiency—all at your fingertips!
                            </p>
                            <h4 className='breadcrumb_heading'>Service</h4>
                            <div className='breadcrumb'>
                                <ul>
                                    <li><Link href='#'>Home</Link></li>
                                    <li><Link href='#'>Service</Link></li>
                                    <li><Link href='#'>Decoration</Link></li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className='service_filter'>
                <Container className='container_service'>
                    <Row>
                        <Col md='12'>
                            <h4 className='service_filter_heading'>
                                Top Event Vendors Near Me</h4>
                            <p className='sec_head_para'>
                                Find vendors for Decoration, corporate Food & Catering , Marriage Band, Music DJ and more. See thousands of <br />photos of real events and contact your favorite vendors to learn more or get a quote.
                            </p>
                        </Col>
                    </Row>

                    <Row>
                        <Col md='12' className='d-flex justify-content-center gap-3'>

                            <Button className='btn btn-outline-dark'>Decoration</Button>
                            <Button className='btn btn-outline-dark'>Food & Cartering</Button>
                            <Button className='btn btn-outline-dark'>Marriage Band</Button>
                            <Button className='btn btn-outline-dark'>Music DJ</Button>

                        </Col>
                        <Col md='3'>
                            <FilterCard />
                        </Col>
                        <Col md='9'>
                            <Row>
                                <Col lg='12'>
                                    <h4 className='text-blue my-3'>Decoration Service</h4>
                                    <div className='selected_filters'>
                                        <div className='filters_div'>
                                            <span>20000</span>
                                            <Close className='close' />
                                        </div>
                                        <div className='filters_div'>
                                            <span>Bhubaneswar</span>
                                            <Close className='close' />
                                        </div>
                                        <div className='filters_div'>
                                            <span>Flower</span>
                                            <Close className='close' />
                                        </div>
                                        <div className='filters_div'>
                                            <span>Wedding</span>
                                            <Close className='close' />
                                        </div>
                                    </div>
                                </Col>
                                {paginatedEvents.map((event) => (
                                    <Col key={event.id} xs="12" sm="6" md="6" lg="4">
                                        <EventCard
                                            event_card_img_custom_class="filter_card_img"
                                            image={event.image}
                                            organizerImage={event.organizerImage}
                                            organizerName={event.organizerName}
                                            organizerType={event.organizerType}
                                            rating={event.rating}
                                            reviews={event.reviews}
                                            location={event.location}
                                            price={event.price}
                                            available={event.available}
                                            button_text="Send Message"
                                        />
                                    </Col>
                                ))}
                                <Col md='12'>
                                    <div className="pagination d-flex justify-content-center my-4">
                                        <Button disabled={currentPage === 1} onClick={handlePrev} color='primary' className="mx-2">Previous</Button>
                                        <span className="align-self-center">Page {currentPage} of {totalPages}</span>
                                        <Button disabled={currentPage === totalPages} onClick={handleNext} color='primary' className="mx-2">Next</Button>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </section>
        </React.Fragment>
    )
}

export default ServiceDecoration