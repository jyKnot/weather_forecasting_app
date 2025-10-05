import React, { useMemo, useState } from 'react';
import useFetchWeather from './hooks/useFetchWeather';
import './App.css';
import SearchBar from "./components/SearchBar";

function App() {
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const [place, setPlace] = useState(null); // { name, state, country, lat, lon }

  <div style={{ maxWidth: 640, margin: "16px auto" }}>
  <SearchBar onPlaceSelect={setPlace} />
  {place && (
    <p style={{ color: "white", marginTop: 8 }}>
      Selected: {place.name}{place.state ? `, ${place.state}` : ""}{place.country ? `, ${place.country}` : ""} ({place.lat.toFixed(2)}, {place.lon.toFixed(2)})
    </p>
  )}
</div>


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
    <div className="app">


      {/* Put the search bar near the top; when a city is chosen, it updates `place` */}
      <div style={{ maxWidth: 640, margin: "16px auto" }}>
        <SearchBar onPlaceSelect={setPlace} />
      </div>

      <h1 className="heading">Weather</h1>

      {!place && (
        <p className="info">Search and select a city to see the forecast.</p>
      )}

      {place && loading && <p className="info">Loading...</p>}
      {place && error && <p className="error">Error: {error}</p>}

      {place && data && (
        <>
          <h2 className="subheading">
            {data.city?.name}, {data.city?.country}
          </h2>
          <div className="grid">
            {data.list?.slice(0, 8).map((item) => (
              <div key={item.dt} className="card">
                <p>{new Date(item.dt * 1000).toLocaleString()}</p>
                <p>Temp: {Math.round(item.main.temp)}°C</p>
                <p>
                  {item.weather?.[0]?.main} — {item.weather?.[0]?.description}
                </p>
                <p>Wind: {Math.round(item.wind.speed)} m/s</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
