import React, { useState } from "react";
import {
  TextField,
  Box,
  IconButton,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export default function SearchBar({ onPlaceSelect }) {
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);

  // Enter key → geocode by name
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          query
        )}&limit=1&appid=${API_KEY}`
      );
      const data = await res.json();

      if (data.length > 0) {
        const place = data[0];
        onPlaceSelect?.({
          name: place.name,
          country: place.country,
          lat: place.lat,
          lon: place.lon,
        });
      } else {
        alert("City not found");
      }
    } catch (err) {
      console.error(err);
      alert("Error fetching city");
    }
  };

  // Button → use browser geolocation, then reverse geocode
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${API_KEY}`
          );
          const data = await res.json();
          const first = data[0];
          const place = {
            name: first?.name || "My location",
            country: first?.country,
            lat: latitude,
            lon: longitude,
          };
          onPlaceSelect?.(place);
          setQuery(`${place.name}${place.country ? ", " + place.country : ""}`);
        } catch (e) {
          console.error(e);
          alert("Couldn't determine your city from your location.");
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        console.warn(err);
        setLocating(false);
        alert("Couldn't get your location (permission denied or unavailable).");
      }
    );
  };

  // Single return — input + location button
  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 1,
        mb: 2,
      }}
    >
      <TextField
        label="Search city"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        variant="outlined"
        size="small"
        InputLabelProps={{ style: { color: "white" } }}
        inputProps={{ style: { color: "white" } }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "white" },
            "&:hover fieldset": { borderColor: "#90caf9" },
            "&.Mui-focused fieldset": { borderColor: "#64b5f6" },
          },
          minWidth: 280,
        }}
      />

      <Tooltip title="Use my location">
        <span>
          <IconButton
            onClick={handleUseMyLocation}
            disabled={locating}
            aria-label="Use my location"
            sx={{ border: "1px solid #90caf9", color: "white" }}
          >
            {locating ? <CircularProgress size={18} /> : <MyLocationIcon />}
          </IconButton>
        </span>
      </Tooltip>
    </Box>
  );
}
