import React from 'react';

import './marquee.css';
import star from '../../assets/images/star.png';


const Marquee = props => {
  return (
    <React.Fragment>
      <div className="marquee_container">
        <div className="marquee">
          <h3>Book Your Corporate Meeting</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Book Tickets</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Book Service</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Festival Event</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Wedding Event</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
        </div>
        <div className="marquee">
          <h3>Book Your Corporate Meeting</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Book Tickets</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Book Service</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Festival Event</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
          <h3>Wedding Event</h3>
          <img src={star} className='marquee_img' alt='marquee_image' />
        </div>
      
      </div>
    </React.Fragment>
  )
}
export default Marquee;
