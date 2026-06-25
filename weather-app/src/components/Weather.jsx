import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }

    try {
      console.log("Searching for:", city);

      const res = await axios.get(
        `http://localhost:5000/weather/${city}`
      );

      console.log("Response:", res.data);

      setWeather(res.data);
    } catch (err) {
      console.error("Error:", err);

      if (err.response) {
        alert(err.response.data.message || "City not found");
      } else {
        alert("Cannot connect to backend server");
      }

      setWeather(null);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
          width: "200px",
        }}
      />

      <button onClick={getWeather}>
        Search
      </button>

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.city}</h2>
          <p>Temperature: {weather.temperature} °C</p>
          <p>Humidity: {weather.humidity}%</p>
          <p>Weather: {weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;