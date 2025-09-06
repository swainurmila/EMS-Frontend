
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import React, { useState } from "react";
import Slider from "react-slick";
// import "slick-carousel/slick-theme.css";
// import "slick-carousel/slick.css";
import "./DD_carousel.css";

import d_details1 from "../../assets/images/OurServices/d_details1.jpg";
import d_details2 from "../../assets/images/OurServices/d_details2.jpg";
import d_details3 from "../../assets/images/OurServices/d_details3.jpg";
import d_details4 from "../../assets/images/OurServices/d_details4.jpg";
import d_details5 from "../../assets/images/OurServices/d_details5.jpg";

const images = [d_details1, d_details2, d_details3, d_details4, d_details5];

const CustomNextArrow = (props) => (
  <IconButton {...props} className="next-arrow">
    <ArrowForwardIos />
  </IconButton>
);

const CustomPrevArrow = (props) => (
  <IconButton {...props} className="prev-arrow">
    <ArrowBackIos />
  </IconButton>
);

const ImageCarousel = () => {
  const [slider, setSlider] = useState(null);

  const settings = {
    dots: false, // No default dots, using thumbnails instead
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
  };

  return (
    <div className="carousel-container">
      {/* Main Image Slider */}
      <Slider ref={setSlider} {...settings}>
        {images.map((img, index) => (
          <div key={index} className="main-slide">
            <img src={img} alt={`Slide ${index}`} className="main-image" />
          </div>
        ))}
      </Slider>

      {/* Custom Thumbnails */}
      <div className="thumbnail-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Thumbnail ${index}`}
            className="thumbnail-image"
            onClick={() => slider.slickGoTo(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
