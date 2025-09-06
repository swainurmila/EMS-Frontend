import React from "react";
import { Card, CardBody, CardText, Button, Badge } from "reactstrap";
import { LocationOn, Star, FavoriteBorder } from "@mui/icons-material";
import './eventCard.css';

const EventCard = ({
  image,
  event_card_img_custom_class,
  organizerImage,
  organizerName,
  organizerType,
  rating,
  reviews,
  location,
  price,
  available,
  button_text,
}) => {
  return (
    <Card className="event-card">
      {/* Image Section */}
      <div className="event-image">
        {available && (
          <Badge color="success" className="available-badge">
            Available Now
          </Badge>
        )}
        <FavoriteBorder className="wishlist-icon" />
        <img src={image} alt="Event Venue" className={`card-img ${event_card_img_custom_class}`} />
      </div>

      {/* Card Body */}
      <CardBody>
        <div className="organizer-info">
          <div className="d-flex justify-content-stert gap-4 align-items-center">
            <img src={organizerImage} alt="Organizer" className="organizer-img" />
            <div>
              <h5 className="organizer-name">{organizerName}</h5>
              <CardText className="organizer-type">{organizerType}</CardText>
            </div>
          </div>
          <div className="rating">
            <div>
              <Star className="star-icon" />
              <span>{rating}</span>
            </div>
            <span className="reviews">({reviews} reviews)</span>
          </div>
        </div>

        {/* Location */}
        <CardText className="location mt-3">
          <LocationOn className="location-icon" />
          <span className="location-text">{location}</span>
        </CardText>

        {/* Price Section */}
        <CardText className="price">
          <span className="startFromText">Starting from</span>
          <span className="amount">₹ {price} /-</span>
        </CardText>

        {/* Buttons */}
        <div className="card-buttons">
          {/* <Button color="link" className="customize-btn">
            Customize
          </Button> */}
          <Button color="primary" className="book-btn">
            {button_text}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default EventCard;
