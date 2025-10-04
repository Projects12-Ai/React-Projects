import React, { useState } from "react";
import Axios from "axios";

// Replace this with your actual Mapbox API key
const API_KEY = "<YOUR_MAPBOX_ACCESS_TOKEN>";

const Fly = ({ setLat, setLon }) => {
  const [city, setCity] = useState("Kolkata");

  function getCoordinates() {
    Axios.get(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${city}.json?access_token=${API_KEY}`
    )
      .then((res) => {
        const [longitude, latitude] = res.data.features[0].geometry.coordinates;
        setLon(longitude);
        setLat(latitude);
      })
      .catch((err) => {
        console.error("Error fetching location:", err);
        alert("City not found. Please try again.");
      });
  }

  return (
    <div className="fly">
      <h2>Enter a city name</h2>
      <div className="inp-box">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getCoordinates}>Go</button>
      </div>
    </div>
  );
};

export default Fly;
