import React from 'react';
import { Button, Col, Container, Row } from 'reactstrap';


import users1 from '../../assets/images/avatars/01.png';
import users2 from '../../assets/images/avatars/02.png';
import users3 from '../../assets/images/avatars/03.png';
import users4 from '../../assets/images/avatars/04.png';
import home_heroimg1 from '../../assets/images/page_iamges/e_home1.jpg';
import home_heroimg2 from '../../assets/images/page_iamges/e_home2.jpg';
import home_heroimg3 from '../../assets/images/page_iamges/e_home3.jpg';

import ev_ourService1 from '../../assets/images/OurServices/ev_ourService1.jpg';
import ev_ourService2 from '../../assets/images/OurServices/ev_ourService2.jpg';
import ev_ourService3 from '../../assets/images/OurServices/ev_ourService3.jpg';

import ems_event1 from '../../assets/images/products/ems_event1.png';
import ems_event2 from '../../assets/images/products/ems_event2.png';
import ems_event3 from '../../assets/images/products/ems_event3.jpg';
import ems_event4 from '../../assets/images/products/ems_event4.jpg';
import ems_event5 from '../../assets/images/products/ems_event5.jpg';
import ems_event6 from '../../assets/images/products/ems_event6.png';

import { ArrowForwardSharp } from '@mui/icons-material';
import EventCard from './EventCard';
import Marquee from './Marquee';
import TestimonialCarousel from './Testimonial';

const eventData = [
  { "id": 1, "image": ems_event1, "organizerImage": users2, "organizerName": "Prime Organizer", "organizerType": "Wedding Planner", "rating": "4.5", "reviews": "500", "location": "XIMB Square, Nandankanan Rd, near S...", "price": "2,00,000", "available": true },
  { "id": 2, "image": ems_event2, "organizerImage": users2, "organizerName": "Elite Events", "organizerType": "Corporate Planner", "rating": "4.8", "reviews": "620", "location": "Connaught Place, New Delhi", "price": "1,50,000", "available": true },
  { "id": 3, "image": ems_event3, "organizerImage": users2, "organizerName": "Grand Celebrations", "organizerType": "Birthday & Parties", "rating": "4.2", "reviews": "300", "location": "MG Road, Bangalore", "price": "90,000", "available": false },
  { "id": 4, "image": ems_event4, "organizerImage": users2, "organizerName": "Royal Weddings", "organizerType": "Luxury Weddings", "rating": "4.9", "reviews": "850", "location": "Marine Drive, Mumbai", "price": "3,00,000", "available": true },
  { "id": 5, "image": ems_event5, "organizerImage": users2, "organizerName": "Party People", "organizerType": "Casual & Clubbing Events", "rating": "4.6", "reviews": "400", "location": "Banjara Hills, Hyderabad", "price": "80,000", "available": true },
  { "id": 6, "image": ems_event6, "organizerImage": users2, "organizerName": "Conference Masters", "organizerType": "Business Conferences", "rating": "4.3", "reviews": "350", "location": "Cyber Hub, Gurgaon", "price": "1,20,000", "available": false }
]


const Home = () => {
  document.title = "Eventto - Your Go-To Platform for Event Planning! Find, Book, and Manage Events Effortlessly Anywhere in India with Eventto Online Event Management.";
  return (
    <React.Fragment>
      <section>
        <Container className='pt-3'>
          <Row className='d-flex justify-content-center flex-column align-items-center my-3'>
            <Col md='10' className='d-flex justify-content-center gap-3 align-items-center'>
              <h2 className='home_hero_h2'>Experience</h2>
              <div className='home_hero_img'>
                <img className='home_hero_img' src={home_heroimg1} alt="Home" />
              </div>
              <h2 className='home_hero_h2'>Event Like</h2>
            </Col>
            <Col md='10' className='d-flex justify-content-center gap-3 align-items-center'>
              <div className='home_hero_img'>
                <img className='home_hero_img' src={home_heroimg2} alt="Home" />
              </div>
              <h2 className='home_hero_h2 text-blue'>Never Before</h2>
              <div className='home_hero_img'>
                <img className='home_hero_img' src={home_heroimg3} alt="Home" />
              </div>
            </Col>
            <Col md='8' className='mt-3'>
              <p className='text-center'>Welcome to Event Management agency, where innovation meets excellence in event planning . <br />We take pride in crafting extraordinary moments tailored to your vision</p>
            </Col>
            <Col md='8' className='mt-3'>
              <Row>
                <Col md='12' className='d-flex justify-content-around align-items-center'>
                  <div className='satisfied_clients'>
                    <img src={users1} alt='Client' />
                    <img src={users2} alt='Client' />
                    <img src={users3} alt='Client' />
                    <img src={users4} alt='Client' />
                    <div className='satsfied_counts'>23k+</div>
                    <h5 className='satisfied_users'>total satisfied Clients</h5>
                  </div>
                  <Button className='btn btn-primary custom_btn'>
                    Get Strated &nbsp;
                    <ArrowForwardSharp className="arrow-forward-sharp" />
                  </Button>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col md='12'>
              <h5 className='custom_heading1'>Fresh Recommendations Event</h5>
            </Col>
          </Row>
          <Row>
            {eventData.map((event) => (
              <Col key={event.id} xs="12" sm="6" md="6" lg="4">
                <EventCard
                  image={event.image}
                  organizerImage={event.organizerImage}
                  organizerName={event.organizerName}
                  organizerType={event.organizerType}
                  rating={event.rating}
                  reviews={event.reviews}
                  location={event.location}
                  price={event.price}
                  available={event.available}
                  button_text="Book Now"
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className='section_service home_service'>
        <Container className='container_service mt-5'>
          <Row>
            <Col md='12'>
              <Button className='btn btn-outline-dark my-2'>GET EXPERIENCE</Button>
              <h4 className='service_heading'>Get the best experience in <br /> Corporate Meeting</h4>
              <p className='service_para'>
                Like previous year this year we are arranging world marketing <br />summit {new Date().getFullYear()}. Its the gathering of all the big
              </p>
              {/* <h4 className='breadcrumb_heading'>Service</h4> */}
            </Col>
          </Row>
        </Container>
      </section>

      <section className='flash_notice'>
        <Container fluid className='p-0 my-4'>
          <Marquee />
        </Container>
      </section>

      <section className='container_timeline'>
        <Container>
          <Row>
            <Col md='12'>
              <h5 className='time_line_header'>Our Services</h5>
              <p className='time_line_text'>Food & Catering Services, Decoration, Marriage Band,<br /> Lighting Services</p>
            </Col>
            <Col md='12'>
              <div className="timeline">
                <ul>
                  <li>
                    <div className="content_img">
                      <img src={ev_ourService1} className='timeline_img' alt='Service' />

                    </div>
                    <div className="content_details">
                      <h3>Food Service</h3>
                      <p>The practical knowledge of breathing techniques gives you balance and wisdom that will transform your life by unlocking the true potential of your mind and soul by bringing them fullness. </p>
                      <Button className='btn btn-outline-dark'>Book Now</Button>
                    </div>
                  </li>

                  <li>
                    <div className="content_img">
                      <img src={ev_ourService2} className='timeline_img' alt='Service' />

                    </div>
                    <div className="content_details">
                      <h3>Flower Decoration Services</h3>
                      <p>The practical knowledge of breathing techniques gives you balance and wisdom that will transform your life by unlocking the true potential of your mind and soul by bringing them fullness.</p>
                      <Button className='btn btn-outline-dark'>Book Now</Button>
                    </div>
                  </li>

                  <li>
                    <div className="content_img">
                      <img src={ev_ourService3} className='timeline_img' alt='Service' />

                    </div>
                    <div className="content_details">
                      <h3>Marriage Band Services</h3>
                      <p>The practical knowledge of breathing techniques gives you balance and wisdom that will transform your life by unlocking the true potential of your mind and soul by bringing them fullness. </p>
                      <Button className='btn btn-outline-dark'>Book Now</Button>
                    </div>
                  </li>


                  <div style={{ clear: "both" }}></div>
                </ul>


              </div>
              <Button className='btn btn-outline-timeline'>Other Services</Button>
            </Col>
          </Row>
        </Container>

      </section>

      <section className='section_testimonials'>
        <Container>
          <TestimonialCarousel />

        </Container>
      </section>

    
    </React.Fragment>
  )
}

export default Home