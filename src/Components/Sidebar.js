import React from 'react';
import './Sidebar.css';

function Sidebar({ onPlaceClick }) {
  const places = [
    "The Mayflower Hotel", "Chtaura Park Hotel", "Midtown Hotel & Suites", "Kempinski Summerland Hotel & Resort Beirut",
    "Intercontinental Phoenicia Beirut", "Burj On Bay Hotel", "Riviera Hotel and Beach Lounge", "Louis V Hotel"
  ];

  return (
    <div className="sidebar">
      <h3>Best hotels</h3>
      <ul>
        {places.map(place => (
          <li key={place} onClick={() => onPlaceClick(place)}>
            {place}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
