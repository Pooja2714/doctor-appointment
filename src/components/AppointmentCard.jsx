import React, { useState } from "react";
import {
  Card, CardHeader, CardContent, CardActions, Typography,
  Chip, Button, Dialog, DialogActions, DialogTitle, Avatar
} from "@mui/material";
import { Cancel, Edit } from "@mui/icons-material";
import dayjs from "dayjs";

export default function AppointmentCard({ appointment, onCancel }) {
  const [open, setOpen] = useState(false);
  const { patientName, phone, doctor, department, date, time, visitType } = appointment;

  return (
    <>
      <Card>
        <CardHeader
          avatar={<Avatar>{doctor.split(" ")[1][0]}</Avatar>}
          title={doctor}
          subheader={department}
        />
        <CardContent>
          <Typography variant="h6">
            {dayjs(date).format("DD MMM YYYY")} at {dayjs(time).format("HH:mm")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {patientName} — {phone}
          </Typography>
          <Chip
            label={visitType}
            color={visitType === "New" ? "primary" : "secondary"}
            size="small"
            sx={{ mt: 1, mr: 1 }}
          />
          <Chip label="Booked" color="success" size="small" sx={{ mt: 1 }} />
        </CardContent>
        <CardActions>
          <Button size="small" startIcon={<Edit />}>
            Edit
          </Button>
          <Button
            size="small"
            color="error"
            startIcon={<Cancel />}
            onClick={() => setOpen(true)}
          >
            Cancel
          </Button>
        </CardActions>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Cancel this appointment?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>No</Button>
          <Button
            onClick={() => {
              onCancel();
              setOpen(false);
            }}
            color="error"
          >
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
