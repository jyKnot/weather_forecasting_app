import React from "react";
import {
  Container,
  Paper,
  Typography,
  Card,
  CardContent,
  Box,
} from "@mui/material";

export default function WeatherApp({ city, current, forecast = [] }) {
  return (
    <Container
      maxWidth="sm"
      sx={{ py: { xs: 2, md: 4 }, px: { xs: 1, md: 2 } }}
    >
      {/* Main Card */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: 4,
          backgroundColor: "#ffffffdd",
          backdropFilter: "blur(5px)",
        }}
      >
        {/* Header */}
        <Typography
          variant="h5"
          gutterBottom
          sx={{ textAlign: "center", fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
        >
          Weather Forecast
        </Typography>

        {/* Current Weather */}
        {current && typeof current.temp === "number" ? (
          <Card
            sx={{
              mb: 3,
              backgroundColor: "#f5f9ff",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <Typography
                variant="h6"
                sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }}
              >
                {city}
              </Typography>

              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
              >
                {new Date().toLocaleString()}
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  my: 1,
                  fontSize: { xs: "2.5rem", sm: "3.5rem" },
                  fontWeight: "bold",
                  lineHeight: 1,
                }}
              >
                {Math.round(current.temp)}°C
              </Typography>

              <Typography
                variant="subtitle1"
                sx={{
                  textTransform: "capitalize",
                  fontSize: { xs: "1rem", sm: "1.25rem" },
                }}
              >
                {current.description}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontSize: { xs: "0.8rem", sm: "0.9rem" },
                  mt: 1,
                }}
              >
                Wind: {current.wind} m/s • Humidity: {current.humidity}%
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, textAlign: "center" }}
          >
            Enter a city to see the weather.
          </Typography>
        )}

        {/* Hourly Forecast — fixed order, mobile-friendly horizontal strip */}
        {forecast && forecast.length > 0 && (
          <>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                textAlign: "center",
                fontSize: { xs: "1.1rem", sm: "1.25rem" },
                mt: 2,
              }}
            >
              Next 24 Hours
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                overflowX: "auto",
                pb: 1,
                px: 0.5,
                scrollSnapType: "x mandatory",
                WebkitOverflowScrolling: "touch",
                direction: "ltr", // ensure left-to-right order
              }}
            >
              {forecast.slice(0, 8).map((hour, i) => (
                <Paper
                  key={hour.dt || hour.time || i}
                  elevation={1}
                  sx={{
                    p: { xs: 1.5, sm: 2 },
                    textAlign: "center",
                    borderRadius: 3,
                    width: 120,
                    flex: "0 0 auto",
                    scrollSnapAlign: "start",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem" } }}
                  >
                    {formatHour(hour.time)}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: { xs: "1.25rem", sm: "1.5rem" },
                      fontWeight: "bold",
                    }}
                  >
                    {Math.round(hour.temp)}°
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      textTransform: "capitalize",
                      fontSize: { xs: "0.8rem", sm: "0.9rem" },
                    }}
                  >
                    {hour.condition}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontSize: { xs: "0.7rem", sm: "0.8rem" } }}
                  >
                    {hour.wind} m/s
                  </Typography>
                </Paper>
              ))}
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
}

/* ---- helpers ---- */
function formatHour(timeOrIso) {
  const d = typeof timeOrIso === "number" ? new Date(timeOrIso) : new Date(timeOrIso);
  return d.toLocaleTimeString([], { hour: "numeric" });
}
