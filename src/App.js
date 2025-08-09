import React, { useState } from 'react';
import './App.css';

import Navbar from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import Footer from './Components/Footer';
import Home from './Components/Home';

function App() {
  const [selectedPlace, setSelectedPlace] = useState(null);

  const touristData = {
    "The Mayflower Hotel": {
      img: "/pic1.jpg",
      text: "WELCOME TO THE MAYFLOWER BEIRUT There are several charming hotels in central Beirut but one is distinctively in a class of its own, The Mayflower Hotel. Being among the oldest privately-owned hotels in Beirut and with the owners still playing an active daily role, The Mayflower Hotel will celebrate its 60th anniversary in 2017. The completed rooms renovation initiated in 2006 combines all amenities and comfort that traveler has come to expect while maintaining its authentic style and character. "
    },
    "Chtaura Park Hotel": {
      img: "/pic2.jpg",
      text: "Located in the heart of the Bekaa valley, the only hotel with the ultimate luxury for ideal weekend getaways, business or leisure retreats, with exquisite outdoors for receptions, team buildings and stunning weddings. With 75 rooms and suites, the Hotel offers you an ultimate comfort with newly renovated rooms, fully equipped. "
    },
    "Midtown Hotel & Suites": {
      img: "/pic3.jpg",
      text: "It will be our pleasure to host you at MidTown Hotel & Suites, Beirut's affordable luxury. 'Mid' Town is a New contemporary hotel, in 'Mid' Beirut upscale Hamra District! MidTown Hotel & Suites is a 2-minute walk from the vibrant shopping, restaurants and nightlife of Makdessi, Bliss and Hamra Streets. MidTown is a few steps from the American University of Beirut (AUB) and the Medical Center AUBMC. "
    },
    "Kempinski Summerland Hotel & Resort Beirut": {
      img: "/pic4.jpg",
      text: "Welcome to Kempinski Summerland Hotel & Resort, the exclusive five-star luxury hotel and beach resort in Beirut. A distinguished location on the coast of the Mediterranean Sea, a hotel and resort uniquely famous in Beirut for Summerland Bay's own private beach and marina, a labyrinth of pools with pool-bars and private Jacuzzi bungalows."
    },
    "Intercontinental Phoenicia Beirut": {
      img: "/pic5.jpg",
      text: "Located in the heart of Beirut, the iconic InterContinental Phoenicia Beirut offers stunning views of the Mediterranean and is just a short drive from the airport. Steps away lie Zaitunay Bay and the Corniche promenade, while the Downtown district is within short walking distance, and cultural and shopping hotspots are minutes away by taxi. Along with its exceptional location, the hotel boasts amenities, including a spa, multiple dining options, and versatile event spaces."
    },
    "Burj On Bay Hotel": {
      img: "/pic6.jpg",
      text: "The Hotel is superbly located in Tabarja-Kfaryassine Area and is merely a few minutes away from the main attractions of the city such as Casino du Liban.Each 129 Sea view Rooms & Suites is designed so the guest feels very comfortable and has quiet relaxing sleep.With 5 different outlets to choose from,in addition to a Gym, outdoor pool and 3 conference rooms up to 500 delegates and 200 parking lot."
    },
    "Riviera Hotel and Beach Lounge": {
      img: "/pic7.jpg",
      text: "Riviera Hotel Beirut is 5 star standard Beachfront hotel located in the heart of Beirut on the Mediterranean Sea. Most of Riviera’s modern guest rooms and suites include private balconies boasting either uninterrupted seaside views overlooking the Corniche with views along Beirut’s superb coastline."
    },
    "Louis V Hotel": {
      img: "/pic8.jpg",
      text: "A distinguished location facing the Mediterranean Sea, A brand new 5 star hotels Located in Beirut Bay Side near Shopping center and Malls, one minute away from the lively restaurants, famous club and pubs in the town.Louis V is a refined world of hospitality where you can enjoy indulgent serenity at the spa, reviving workouts at the gym, hangouts and meeting in our 360 degrees bar lounge."
    }
  };

  return (
    <div className="App">
      <Navbar />

      <div className="main-layout">
        <Sidebar onPlaceClick={setSelectedPlace} />
        <Home place={selectedPlace ? touristData[selectedPlace] : null} />
      </div>

      <Footer />
    </div>
  );
}

export default App;
