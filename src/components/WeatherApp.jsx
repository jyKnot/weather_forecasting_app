import React from "react";
import { Container, Paper, Typography } from "@mui/material";

export default function WeatherApp() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 4 }}>
        <Typography variant="h5" gutterBottom>
          MUI Weather
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Step 1 skeleton — UI mounted.
        </Typography>
      </Paper>
    </Container>
  );
}
