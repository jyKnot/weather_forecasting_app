import React, { useMemo, useState } from "react";
import useFetchWeather from "./hooks/useFetchWeather";
import "./App.css";
import SearchBar from "./components/SearchBar";
import WeatherApp from "./components/WeatherApp"; // 👈 import your MUI display component

function App() {
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const [place, setPlace] = useState(null); // { name, state, country, lat, lon }

  // Build the URL only when a place is selected
  const url = useMemo(() => {
    if (!place) return null;
    const base = "https://api.openweathermap.org/data/2.5/forecast";
    const params = new URLSearchParams({
      lat: String(place.lat),
      lon: String(place.lon),
      appid: API_KEY,
      units: "metric",
    });
    return `${base}?${params.toString()}`;
  }, [place, API_KEY]);

  // Only call the hook when we have a URL
  const { data, loading, error } = useFetchWeather(url);

  return (
    <div className="app" style={{ padding: "16px" }}>
      {/* --- Search Bar --- */}
      <div style={{ maxWidth: 640, margin: "16px auto" }}>
        <SearchBar onPlaceSelect={setPlace} />
        {place && (
          <p style={{ color: "white", marginTop: 8 }}>
            Selected: {place.name}
            {place.state ? `, ${place.state}` : ""}
            {place.country ? `, ${place.country}` : ""} (
            {place.lat.toFixed(2)}, {place.lon.toFixed(2)})
          </p>
        )}
      </div>

      {/* --- App heading --- */}
      <h1 className="heading" style={{ color: "white", textAlign: "center" }}>
        Weather
      </h1>

      {/* --- Conditional rendering --- */}
      {!place && (
        <p className="info" style={{ textAlign: "center", color: "white" }}>
          Search and select a city to see the forecast.
        </p>
      )}
      {place && loading && (
        <p className="info" style={{ textAlign: "center", color: "white" }}>
          Loading...
        </p>
      )}
      {place && error && (
        <p className="error" style={{ textAlign: "center", color: "red" }}>
          Error: {error}
        </p>
      )}

      {/* --- Weather Display --- */}
      {place && data && (
        <WeatherApp
          city={`${data.city?.name}, ${data.city?.country}`}
          current={{
            temp: data.list[0].main.temp,
            wind: data.list[0].wind.speed,
            humidity: data.list[0].main.humidity,
            description: data.list[0].weather[0].description,
          }}
          forecast={data.list.map((item) => ({
            time: item.dt_txt,
            temp: item.main.temp,
            condition: item.weather[0].main,
            wind: item.wind.speed,
          }))}
          onSearch={(query) => {
            // Optional: you could later replace this with direct geocoding search
            console.log("Manual search triggered:", query);
          }}
        />
      )}
    </div>
  );
}

export default App;
