import React, { useState } from "react";
import axios from "axios";
import { Card, CardContent, Typography, Container } from "@mui/material";
import "./WeatherApp.css";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setWeather(null);

      const response = await axios.get(
        "https://api.weatherapi.com/v1/current.json",
        {
          params: {
            key: API_KEY,
            q: city,
          },
        }
      );

      setWeather(response.data);
    } catch (error) {
      alert("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" className="app-container">
      <Typography variant="h2" className="title" >
        Weather App
      </Typography>

      <div className="search-box" style={{ marginTop:'40px'}}>
        <input
          type="text"
          value={city}
          placeholder="Enter city name"
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <Typography>Loading data...</Typography>}

      {weather && !loading && (
        <Card className="weather-main-card">
          <CardContent>
            <Typography variant="h5" className="city-name">
              {weather.location.name}, {weather.location.country}
            </Typography>

            <div className="weather-grid">
              <div className="weather-item">
                <Typography variant="subtitle1">Temperature</Typography>
                <Typography variant="h6">
                  {weather.current.temp_c}°C
                </Typography>
              </div>

              <div className="weather-item">
                <Typography variant="subtitle1">Humidity</Typography>
                <Typography variant="h6">
                  {weather.current.humidity}%
                </Typography>
              </div>

              <div className="weather-item">
                <Typography variant="subtitle1">Condition</Typography>
                <Typography variant="h6">
                  {weather.current.condition.text}
                </Typography>
              </div>

              <div className="weather-item">
                <Typography variant="subtitle1">Wind Speed</Typography>
                <Typography variant="h6">
                  {weather.current.wind_kph} kph
                </Typography>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default WeatherApp;