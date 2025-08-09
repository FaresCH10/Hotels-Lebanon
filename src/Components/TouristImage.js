import React from 'react';
import './TouristImage.css';

function TouristImage(props) {
  return (
    <div className="tourist-image">
      <img src={props.src} alt={props.title} />
      <p>{props.title}</p>
    </div>
  );
}

export default TouristImage;
