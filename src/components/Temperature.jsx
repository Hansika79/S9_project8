import React, { useState } from "react";
import { Link } from "react-router-dom"
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {

  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [error, setError] = useState("");

  const getTemperature = () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setTemp(null);

    // Step 1: City → Lat/Lon
    axios.get(
      "https://geocoding-api.open-meteo.com/v1/search",
      { params: { name: city, count: 1 } }
    )
    .then(res => {
      const { latitude, longitude } = res.data.results[0];

      // Step 2: Weather
      return axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
          params: {
            latitude,
            longitude,
            current_weather: true
          }
        }
      );
    })
    .then(res => {
      setTemp(res.data.current_weather.temperature);
    })
    .catch(() => {
      setError("City not found");
    });
  };

  return (
    <div>
      <div className="head">
        <Link to="/">Main Page</Link>
        <Link to="/temperature">Weather Page</Link>
        <br />
        <h3>Welcome to API access via Axios - Weather Page!</h3>
      </div>

      <br />

      {/* Text Box */}
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      {/* Button */}
      <button onClick={getTemperature}>Get Temperature</button>

      <br /><br />

      {/* Output */}
      {temp !== null && (
        <h1>Temperature is {temp} °C in {city}</h1>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Temperature;
