import React, { useState } from "react";
import axios from "axios";
import { Container, Grid, Card, CardContent, Typography, Box } from "@mui/material";
import "./WeatherApp.css";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    try {
      const response = await axios.get("https://api.weatherapi.com/v1/current.json", {
        params: { key: API_KEY, q: city },
      });
      setWeather(response.data);
    } catch (error) {
      // Requirement: Trigger alert on invalid city
      alert("Failed to fetch weather data");
      setWeather(null); // Clear previous results on error
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ textAlign: "center", mt: 5 }}>
      <Box className="search-box" sx={{ mb: 4, display: "flex", justifyContent: "center", gap: 1 }}>
        {/* Requirement: Use an 'input' element */}
        <input
          type="text"
          value={city}
          placeholder="Enter city"
          onChange={(e) => setCity(e.target.value)}
          className="search-input"
        />
        {/* Requirement: Use a 'button' element */}
        <button onClick={fetchWeather} className="search-button">
          Search
        </button>
      </Box>

      {/* Requirement: Use a 'p' element for loading text */}
      {loading && <p>Loading data...</p>}

      {!loading && weather && (
        <div className="weather-cards">
          <Grid container spacing={2} justifyContent="center">
            {[
              { label: "Temperature", value: `${weather.current.temp_c}°C` },
              { label: "Humidity", value: `${weather.current.humidity}%` },
              { label: "Condition", value: weather.current.condition.text },
              { label: "Wind Speed", value: `${weather.current.wind_kph} kph` },
            ].map((data, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                {/* Requirement: 'weather-card' class on the card */}
                <Card className="weather-card" elevation={3}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                      {data.label}
                    </Typography>
                    <Typography variant="body1">
                      {data.value}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </div>
      )}
    </Container>
  );
};

export default WeatherApp;