import React from "react"
import { Link, useLocation } from "react-router-dom"
import { Container, Row, Col, Button, Input, InputGroup } from "reactstrap";
import { Instagram, YouTube, LinkedIn, X, Call } from "@mui/icons-material";
import logo from "../assets/images/logo-sm.png";


const Footer = () => {

  const location = useLocation();
  const isHomePage = location.pathname == "/home" || location.pathname == "/";

  console.log(isHomePage);
  
  return (
    <React.Fragment>
      {/* <footer className="footer">
        <Container fluid={true} className="m-0 p-0">
          <Row className="m-0 p-0">
            <Col sm={12} className="d-flex justify-content-center">
              <p>© {new Date().getFullYear()} Event Management System <span className="d-none d-sm-inline-block"> - Designed & Developed by <Link to="https://oasystspl.com/" target="_blank">Oasys TSPL</Link>.</span></p>
            </Col>
          </Row>
        </Container>
      </footer> */}


      <footer className="footer">
        {isHomePage &&
          <section className='section_query'>
            <Container>
              <Row>
                <Col md='6'>
                  <h5 className='sq_heading'>Submit Query</h5>
                  <p className="sq_text">Do facing any problem or have any query! <br />
                    Feel free to reach out and put your query here.
                  </p>
                </Col>
                <Col md='6'>
                  <div className="d-flex justify-content-center mt-4">
                    <InputGroup className="sq_button" style={{ width: "400px" }}>
                      <Input type="text" placeholder="Enter Email" />
                      <Button className="btn custom_btn ">Submit</Button>
                    </InputGroup>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        }

        <Container>
          <Row>
            {/* Left Section */}
            <Col md="12" className="d-flex justify-content-start align-items-center gap-3 mb-2">
              <div className="footer-logo">
                <img src={logo} alt="Eventto" height="50" />
              </div>
              <p className="footer-text">
                Event Management agency, where innovation meets excellence in event planning. <br />We take pride in crafting extraordinary moments tailored to your vision.
              </p>
            </Col>
          </Row>
          <Row>
            {/* Middle Section - Quick Links */}
            <Col md="3" className="d-flex justify-content-start align-items-end">
              <div className="footer-links">
                <div>
                  <h6 className="footer-heading">Quick Link</h6>
                  <Link to="#">Contact us</Link>
                  <Link to="#">Website Policy</Link>
                  <Link to="#">Copyright Policy</Link>
                  <Link to="#">Sitemap</Link>
                </div>
              </div>
            </Col>
            <Col md="3" className="d-flex justify-content-start align-items-end">
              <div className="footer-links">
                <div>
                  <Link to="#">Terms & Conditions</Link>
                  <Link to="#">Hyperlink Policy</Link>
                  <Link to="#">Help</Link>
                  <Link to="#">Disclaimer</Link>
                </div>
              </div>
            </Col>

            {/* Right Section - Help Desk & Social Media */}
            <Col md="3" className="d-flex justify-content-start align-items-end">
              <div className="footer-help">
                <Call className="icon" /> <span>Toll Free / Help Desk</span>
                <h5 className="footer-phone">1800-11-2526</h5>
              </div>

            </Col>
            <Col md="3" className="d-flex justify-content-start align-items-end">
              <div className="footer-social">
                <h6 className="footer-heading">Follow Us</h6>
                <div className="social-icons">
                  <X />
                  <Instagram />
                  <YouTube />
                  <LinkedIn />
                </div>
              </div>
            </Col>
          </Row>

          {/* Bottom Copyright Text */}
          <Row>
            <Col className="text-center mt-3">
              <p className="footer-copyright">&copy; Copyright {new Date().getFullYear()}, EVENTTO</p>
            </Col>
          </Row>
        </Container>
      </footer>
    </React.Fragment>
  )
}

export default Footer
