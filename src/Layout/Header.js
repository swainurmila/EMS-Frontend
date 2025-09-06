import { Favorite, Search } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Button, Col, Container, Input, InputGroup, Modal,
  ModalBody,
  ModalFooter, Nav, Navbar, NavbarBrand, NavItem, NavLink, Row
} from "reactstrap";
import logo from "../assets/images/logo-sm.png";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { userLocation } from "../features/location/locationSlice";
import SelectYourRegion from "./Location";

import Login from '../pages/auth/Login'

const Header = () => {
  const { t } = useTranslation();
  const [selectedLocation, setSelectedLocation] = useState("Select Your Region...");
  const { loading, city } = useSelector((state) => state.currentLocation);
  const dispatch = useDispatch();

  const fetchCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          dispatch(userLocation({ latitude, longitude }));
        },
        (err) => console.error("Error getting location:", err),
        { timeout: 5000, enableHighAccuracy: true }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  };

  useEffect(() => {
    if (!loading && city) {
      setSelectedLocation(city);
    }
  }, [loading, city]);



  const [searchTerm, setSearchTerm] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [open, setOpen] = useState(false);

  const suggestions = [
    "Service 1",
    "Service 2",
    "Event 1",
    "Event 2",
    "Workshop 1",
    "Conference 1",
    "Seminar 2",
    "Music Concert",
    "Art Exhibition",
  ];
  // Handle user input and filter suggestions
  const handleSearch = (event) => {
    const query = event.target.value;
    setSearchTerm(query);

    if (query.length > 0) {
      const filtered = suggestions.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Handle selection of a suggestion
  const handleSelect = (item) => {
    setSearchTerm(item);
    setShowSuggestions(false);
  };


  const toggleLoginModal = () => setOpen(!open);


  return (
    <React.Fragment>
      <Navbar color="light" light expand="md" className="navbar">
        <Container className="my-2">
          <Row className="w-100">
            <Col md="6" className="d-flex">
              <NavbarBrand tag={Link} to="/">
                <img src={logo} alt="Eventto" height="30" />
              </NavbarBrand>

              {/* Search Bar */}
              {/* <InputGroup className="search-container">
              <span className="search-icon">
                <Search />
              </span>
              <Input type="text" placeholder="Search for Service, Event" className="search-input" />
            </InputGroup> */}

              {/* Search Bar */}
              <div className="search-wrapper">
                <InputGroup className="search-container">
                  <span className="search-icon">
                    <Search size={18} />
                  </span>
                  <Input
                    type="text"
                    placeholder="Search for Service, Event"
                    className="search-input"
                    value={searchTerm}
                    onChange={handleSearch}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay to allow clicking
                  />
                </InputGroup>

                {/* AutoComplete Suggestion Dropdown */}
                {showSuggestions && filteredSuggestions.length > 0 && (
                  <ul className="autocomplete-dropdown">
                    {filteredSuggestions.map((item, index) => (
                      <li key={index} onClick={() => handleSelect(item)}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Col>

            <Col md="6" className="d-flex justify-content-end gap-3">
              <Nav className="ms-auto navbar-actions" navbar>
                <NavItem>
                  <SelectYourRegion
                    selectedLocation={selectedLocation}
                    setSelectedLocation={setSelectedLocation}
                    fetchCurrentLocation={fetchCurrentLocation}
                  />
                </NavItem>
                <NavItem>
                  <LanguageSwitcher />
                </NavItem>
                <NavItem>
                  <NavLink href="#" className="icon-button">
                    <Favorite className="heart-icon" />
                  </NavLink>
                </NavItem>
                <NavItem>
                  <Button color="primary" className="login-button" onClick={toggleLoginModal}>
                    {t('login')}
                  </Button>
                </NavItem>
              </Nav>
            </Col>
          </Row>
        </Container>
      </Navbar>

      {/* Login Modal */}
      <Modal isOpen={open} className="modal-xl">
      
        <ModalBody className="m-0 p-0">
        <Button className="btn btn-close_login" onClick={toggleLoginModal}>
            &times;
          </Button>
        <Login />
        </ModalBody>

      </Modal>

    </React.Fragment>
  );
};

export default Header;
