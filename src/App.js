import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      setError("");
      setWeather(null);

      // Step 1: Get city coordinates
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?city=${city}&format=json`
      );
      const geoData = await geoRes.json();
      if (geoData.length === 0) {
        setError("City not found!");
        return;
      }

      const { lat, lon } = geoData[0];

      // Step 2: Get weather from Open-Meteo
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather(weatherData.current_weather);
    } catch (err) {
      setError("Failed to fetch weather. Try again.");
    }
  };

  return (
    <div className="app">
      <h1>🌦 Weather Now</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <p><strong>Temperature:</strong> {weather.temperature}°C</p>
          <p><strong>Wind Speed:</strong> {weather.windspeed} km/h</p>
          <p><strong>Condition:</strong> {weather.weathercode}</p>
        </div>
      )}
    </div>
  );
}

export default App;
