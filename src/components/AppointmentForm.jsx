import React, { useState } from "react";
import {
  Card, CardContent, CardHeader, Grid, TextField, MenuItem,
  FormControl, InputLabel, Select, RadioGroup, FormControlLabel,
  Radio, Checkbox, Button, FormHelperText
} from "@mui/material";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

export default function AppointmentForm({ onAdd }) {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    email: "",
    doctor: "",
    department: "",
    date: null,
    time: null,
    visitType: "New",
    notes: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});

  const doctors = [
    { name: "Dr. Rao", dept: "Cardiology" },
    { name: "Dr. Meera", dept: "Dermatology" },
    { name: "Dr. Arjun", dept: "Pediatrics" },
    { name: "Dr. Priya", dept: "General Medicine" },
  ];

  const validate = () => {
    let newErrors = {};
    if (!form.patientName) newErrors.patientName = "Required";
    if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Enter 10-digit number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.doctor) newErrors.doctor = "Required";
    if (!form.department) newErrors.department = "Required";
    if (!form.date || dayjs(form.date).isBefore(dayjs(), "day"))
      newErrors.date = "Choose a future date";
    if (!form.time) newErrors.time = "Required";
    if (!form.consent) newErrors.consent = "Consent required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAdd({ ...form, id: Date.now() });
      setForm({
        patientName: "",
        phone: "",
        email: "",
        doctor: "",
        department: "",
        date: null,
        time: null,
        visitType: "New",
        notes: "",
        consent: false,
      });
      setErrors({});
    }
  };

  const handleReset = () => {
    setForm({
      patientName: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
    setErrors({});
  };

  return (
    <Card>
      <CardHeader title="Book Appointment" />
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Patient Name"
                value={form.patientName}
                onChange={(e) => handleChange("patientName", e.target.value)}
                fullWidth
                required
                error={!!errors.patientName}
                helperText={errors.patientName}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone Number"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                fullWidth
                required
                error={!!errors.phone}
                helperText={errors.phone}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                fullWidth
                error={!!errors.email}
                helperText={errors.email}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!errors.doctor}>
                <InputLabel>Doctor</InputLabel>
                <Select
                  value={form.doctor}
                  label="Doctor"
                  onChange={(e) => handleChange("doctor", e.target.value)}
                  required
                >
                  {doctors.map((d) => (
                    <MenuItem key={d.name} value={d.name}>
                      {`${d.name} – ${d.dept}`}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>{errors.doctor}</FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!errors.department}>
                <InputLabel>Department</InputLabel>
                <Select
                  value={form.department}
                  label="Department"
                  onChange={(e) => handleChange("department", e.target.value)}
                  required
                >
                  <MenuItem value="Cardiology">Cardiology</MenuItem>
                  <MenuItem value="Dermatology">Dermatology</MenuItem>
                  <MenuItem value="Pediatrics">Pediatrics</MenuItem>
                  <MenuItem value="General Medicine">General Medicine</MenuItem>
                </Select>
                <FormHelperText>{errors.department}</FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={3}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Appointment Date"
                  value={form.date}
                  onChange={(newValue) => handleChange("date", newValue)}
                  disablePast
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.date,
                      helperText: errors.date,
                    },
                  }}
                />
              </LocalizationProvider>
            </Grid>

            <Grid item xs={12} sm={3}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  label="Appointment Time"
                  value={form.time}
                  onChange={(newValue) => handleChange("time", newValue)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.time,
                      helperText: errors.time,
                    },
                  }}
                />
              </LocalizationProvider>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl>
                <RadioGroup
                  row
                  value={form.visitType}
                  onChange={(e) => handleChange("visitType", e.target.value)}
                >
                  <FormControlLabel value="New" control={<Radio />} label="New" />
                  <FormControlLabel
                    value="Follow-up"
                    control={<Radio />}
                    label="Follow-up"
                  />
                </RadioGroup>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Symptoms / Notes"
                value={form.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
                multiline
                rows={3}
                fullWidth
                inputProps={{ maxLength: 200 }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControl error={!!errors.consent}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={form.consent}
                      onChange={(e) => handleChange("consent", e.target.checked)}
                    />
                  }
                  label="I agree to clinic policies"
                />
                <FormHelperText>{errors.consent}</FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} display="flex" justifyContent="flex-end" gap={2}>
              <Button variant="outlined" onClick={handleReset}>
                Reset
              </Button>
              <Button
                variant="contained"
                type="submit"
                disabled={!form.consent}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
}
