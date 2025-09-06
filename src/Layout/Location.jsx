import React, { useEffect, useRef, useState } from "react";
import { Button, Col, FormGroup, Input, Modal, ModalBody, Row } from "reactstrap";
import { ArrowDropDown, GpsFixedSharp } from "@mui/icons-material";
import PropTypes from "prop-types";
import "./Location.css";
import bhubaneswar from "../assets/images/location_icons/bhubaneswar.png";
import hariyana from "../assets/images/location_icons/hariyana.png";
import bengaluru from "../assets/images/location_icons/bengaluru.png";
import ahmedabad from "../assets/images/location_icons/ahmedabad.png";
import bombay from "../assets/images/location_icons/bombay.png";
import kolkata from "../assets/images/location_icons/kolkata.png";
import chennai from "../assets/images/location_icons/chennai.png";
import delhi from "../assets/images/location_icons/delhi.png";

const SelectYourRegion = ({ selectedLocation, setSelectedLocation, fetchCurrentLocation }) => {
    const [modal, setModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [showOtherCities, setShowOtherCities] = useState(false); // Toggle state for other cities
    const modalRef = useRef(null);
    const toggle = () => setModal(!modal);
    const toggleOtherCities = () => setShowOtherCities(!showOtherCities);

    const handleCitySelect = (city) => {
        setSelectedLocation(city);
        localStorage.setItem("city", city);
        setModal(false);
    };

    const popularCities = [
        { name: "Bhubaneswar", img: bhubaneswar },
        { name: "Hariyana", img: hariyana },
        { name: "Bengaluru", img: bengaluru },
        { name: "Ahmedabad", img: ahmedabad },
        { name: "Bombay", img: bombay },
        { name: "Kolkata", img: kolkata },
        { name: "Chennai", img: chennai },
        { name: "Delhi -NCR", img: delhi },
    ];

    const otherCities = [
        "Aalo", "Addanki", "Agar Malwa", "Ahmednagar", "Akbarpur", "Alakode", "Alibaug",
        "Abohar", "Adilabad", "Agartala", "Ahore", "Akividu", "Alangudi", "Aligarh",
        "Abu Road", "Adimali", "Agiripalli", "Aizawl", "Akluj", "Alangulam", "Alipurduar",
        "Achampet", "Adipur", "Agra", "Ajmer", "Akola", "Alappuzha", "Almora", "Acharapakkam",
        "Adoni", "Ahmedgarh", "Akaltara", "Akot", "Alathur", "Alsisar",
        "Aalo", "Addanki", "Agar Malwa", "Ahmednagar", "Akbarpur", "Alakode", "Alibaug",
        "Abohar", "Adilabad", "Agartala", "Ahore", "Akividu", "Alangudi", "Aligarh",
        "Abu Road", "Adimali", "Agiripalli", "Aizawl", "Akluj", "Alangulam", "Alipurduar",
        "Achampet", "Adipur", "Agra", "Ajmer", "Akola", "Alappuzha", "Almora", "Acharapakkam",
        "Adoni", "Ahmedgarh", "Akaltara", "Akot", "Alathur", "Alsisar"
    ];

    const filteredCities = searchTerm
        ? otherCities.filter(city => city.toLowerCase().includes(searchTerm.toLowerCase()))
        : otherCities;

    useEffect(() => {
        const handleClickOutside = (event) => {   
            const currentCity = localStorage.getItem('city');    
            if (modal && modalRef.current && !modalRef.current.contains(event.target) && currentCity && currentCity !== '') {
                setModal(false); 
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [modal]); 
    

    useEffect(() => {
        const currentCity = localStorage.getItem('city');
        if (!currentCity || currentCity === 'Select Your Region...') {
            setModal(true);
        }
    }, []);

    return (
        <div>
            <Button className="select_your_region" color="danger" onClick={toggle}>
                <span>{selectedLocation}</span> <ArrowDropDown />
            </Button>

            <Modal isOpen={modal} toggle={toggle} className="modal-xl" backdrop="static">
                <ModalBody ref={modalRef}>
                    <Row>
                        <Col md={12}>
                            <FormGroup className="mt-3">
                                <Input
                                    type="search"
                                    placeholder="Search for a city..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </FormGroup>

                            <Button
                                className="btn_current_loc"
                                onClick={() => {
                                    fetchCurrentLocation();
                                    setSelectedLocation("Fetching location...");
                                    setTimeout(() => toggle(), 1000);
                                }}
                            >
                                <GpsFixedSharp /> Detect my location
                            </Button>
                        </Col>

                        <Col md={12}>
                            <h4 className="text-center">Popular Cities</h4>
                            <div className="popular_cities_items">
                                {popularCities.map((city, index) => (
                                    <div key={index} className="city_item" onClick={() => handleCitySelect(city.name)}>
                                        <img src={city.img} alt={city.name} />
                                        <p>{city.name}</p>
                                    </div>
                                ))}
                            </div>
                        </Col>

                        {showOtherCities && (
                            <Col md={12}>
                                <h4 className="text-center">Other Cities</h4>
                                <div className="other_cities_items">
                                    {filteredCities.length > 0 ? (
                                        filteredCities.map((city, index) => (
                                            <p key={index} className="other_locs" onClick={() => handleCitySelect(city)}>
                                                {city}
                                            </p>
                                        ))
                                    ) : (
                                        <p className="text-center">No cities found</p>
                                    )}
                                </div>
                            </Col>
                        )}

                        <Button className="cancel_location_dropdown" onClick={toggleOtherCities}>
                            {showOtherCities ? "Hide All Cities" : "View All Cities"}
                        </Button>
                    </Row>
                </ModalBody>
            </Modal>
        </div>
    );
};

SelectYourRegion.propTypes = {
    selectedLocation: PropTypes.string.isRequired,
    setSelectedLocation: PropTypes.func.isRequired,
    fetchCurrentLocation: PropTypes.func.isRequired,
};

export default SelectYourRegion;
