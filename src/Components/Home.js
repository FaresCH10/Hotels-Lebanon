import React from "react";
import "./Home.css";

function Home({ place }) {
  return (
    <div className="content">
      {!place ? (
        <>
          <h2>Welcome to Lebanon</h2>
          <p>Discover the beautiful hotels in Lebanon by selecting from the sidebar.</p>
        </>
      ) : (
        <div className="place-display">
          <img src={place.img} alt="Selected Tourist Place" />
          <p>{place.text}</p>
        </div>
      )}
    </div>
  );
}

export default Home;
