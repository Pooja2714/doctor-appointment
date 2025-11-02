import React, { useState } from "react";
import { Container, Divider, Grid, Snackbar, Alert } from "@mui/material";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentCard from "./components/AppointmentCard";

export default function App() {
  const [appointments, setAppointments] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleAddAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
    setSnackbarOpen(true);
  };

  const handleCancelAppointment = (id) => {
    setAppointments(appointments.filter((a) => a.id !== id));
  };

  return (
    <Container sx={{ mt: 4, mb: 6 }}>
      <AppointmentForm onAdd={handleAddAppointment} />
      <Divider sx={{ my: 4 }} />
      <Grid container spacing={2}>
        {appointments.map((appt) => (
          <Grid item xs={12} sm={6} md={4} key={appt.id}>
            <AppointmentCard
              appointment={appt}
              onCancel={() => handleCancelAppointment(appt.id)}
            />
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Appointment booked successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
}
