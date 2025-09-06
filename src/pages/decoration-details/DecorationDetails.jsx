import React from 'react'
import { Card, CardBody, Col, Container, Row, Button, FormGroup, Label, Input, Form } from 'reactstrap'
import DD_carousel from './DD_carousel'
import { AssistantPhoto, FavoriteBorder, Share } from '@mui/icons-material'

import profileImg from '../../assets/images/avatars/01.png'

const DecorationDetails = () => {
    return (
        <React.Fragment>
            <section className='section_decoraton_details'>
                <Container>
                    <Row>
                        <Col md='12'>
                            <h5 className='dd_heading'>Decoration Details</h5>
                        </Col>
                        <Col md='7' sm='12'>
                            <DD_carousel />
                        </Col>
                        <Col md='5' sm='12'>
                            <Card className='dd_card1 mb-3'>
                                <CardBody className='m-2'>
                                    <Row>
                                        <Col xs='12' className='d-flex justify-content-between align-items-center'>
                                            <h5><span>25000</span> /-</h5>
                                            <div className='dd_card_top'>
                                                <Share />
                                                <FavoriteBorder />
                                            </div>
                                        </Col>
                                        <Col xs='12' className='my-2'>
                                            <p>XIMB Square, Nandankanan Rd, near Swasti Premium, Gajapati Nagar, Bhubaneswar, Odisha 751013</p>
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>
                            <Card className='dd_card2'>
                                <CardBody>
                                    <div className='dd2_profile'>
                                        <div className='dd2_profile_img'>
                                            <img src={profileImg} alt='Profile' />
                                            <div>
                                                <h5>Suryans Organizer</h5>
                                                <p>Wedding Planner</p>
                                            </div>
                                        </div>
                                        <Button className='btn btn-outline-dark'>Chat With Seller</Button>
                                    </div>
                                    <Form className='dd2_form'>
                                        <h5>Hi Suryans Events,</h5>
                                        <Row>
                                            <Col sm='6'>
                                                <FormGroup>
                                                    <Input type='text' placeholder="Full Name" />
                                                </FormGroup>
                                            </Col>
                                            <Col sm='6'>
                                                <FormGroup>
                                                    <Input type='text' placeholder="Number" />
                                                </FormGroup>
                                            </Col>
                                            <Col sm='6'>
                                                <FormGroup>
                                                    <Input type='text' placeholder="Email Address" />
                                                </FormGroup>
                                            </Col>
                                            <Col sm='6'>
                                                <FormGroup>
                                                    <Input type='date' />
                                                </FormGroup>
                                            </Col>
                                            <Col sm='12'>
                                                <FormGroup>
                                                    <Input type='text' placeholder="Details about my wedding" />
                                                </FormGroup>
                                            </Col>
                                        </Row>
                                    </Form>
                                    <p className='dd2_footer_text'>Complete information ensures you get accurate and timely vendor responses</p>
                                </CardBody>
                            </Card>

                            <Button className='btn btn-blue send_btn' type='submit'>Send Message</Button>
                            <p className='dd_report'><AssistantPhoto /> Report Inaccurate Info</p>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className='section_location'>
                <Container>
                    <Row>
                        <Col md='12'>
                            <h5>Office Location</h5>
                            <p>XIMB Square, Nandankanan Rd, near Swasti Premium, Gajapati Nagar, Bhubaneswar, Odisha 751013</p>
                            <iframe className='dd_map_location' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.7793928614747!2d85.81686097595693!3d20.309396512095564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909b9951ae649%3A0x975cd763534e6517!2sFortune%20Tower!5e0!3m2!1sen!2sin!4v1739970168511!5m2!1sen!2sin" style={{ width: '100%', height: '450px', border: '0' }} allowfullscreen="" loading="lazy" ></iframe>

                        </Col>
                    </Row>
                </Container>
            </section>
        </React.Fragment>
    )
}

export default DecorationDetails