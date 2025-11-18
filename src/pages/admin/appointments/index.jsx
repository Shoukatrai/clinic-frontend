import React, { useState, useEffect } from "react";
import DashboardLayout from "../../../components/layouts/DashboardLayout";
import {
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  TableContainer,
  Tooltip,
  Typography,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PageviewOutlinedIcon from "@mui/icons-material/PageviewOutlined";
import Search from "../../../components/Search";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

// Sample appointment data (now includes contact)
const appointmentsData = [
  {
    roomNo: "101",
    patientName: "John Doe",
    patientContact: "john.doe@example.com",
    doctorName: "Dr. Smith",
    appointmentTime: "10:00 AM",
    duration: 30,
    status: "Checked-In",
    notes: "Follow-up patient",
  },
  {
    roomNo: "102",
    patientName: "Jane Doe",
    patientContact: "jane.doe@example.com",
    doctorName: "Dr. Adams",
    appointmentTime: "10:30 AM",
    duration: 30,
    status: "Booked",
    notes: "First visit",
  },
  {
    roomNo: "103",
    patientName: "Mark Lee",
    patientContact: "mark.lee@example.com",
    doctorName: "Dr. Brown",
    appointmentTime: "11:00 AM",
    duration: 30,
    status: "Completed",
    notes: "Regular checkup",
  },
  {
    roomNo: "104",
    patientName: "Sara Khan",
    patientContact: "sara.khan@example.com",
    doctorName: "Dr. Wilson",
    appointmentTime: "11:30 AM",
    duration: 30,
    status: "Booked",
    notes: "Consultation",
  },
];

// Helper for status color
const getStatusColor = (status) => {
  switch (status) {
    case "Booked":
      return "warning";
    case "Checked-In":
      return "info";
    case "Completed":
      return "success";
    case "Cancelled":
      return "error";
    default:
      return "default";
  }
};

const AdminAppointment = () => {
  const [appointments, setAppointments] = useState(appointmentsData);

  useEffect(() => {
    const interval = setInterval(() => {
      setAppointments((prev) =>
        prev.map((app) => {
          if (app.status === "Checked-In" && app.duration > 0) {
            return { ...app, duration: app.duration - 1 };
          }
          return app;
        })
      );
    }, 60000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardLayout>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        mb={3}
      >
        <Typography variant="h5" fontWeight={600}>
          Appointments
        </Typography>
        <Stack direction="row" spacing={1}>
          <Search placeholder="Search by patient or doctor..." />
          <Tooltip title="Search">
            <IconButton size="medium" color="primary">
              <SearchOutlinedIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Reload data">
            <IconButton size="medium" color="primary">
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Button variant="contained" color="primary" startIcon={<AddIcon />}>
            Create Appointment
          </Button>
        </Stack>
      </Stack>

      <TableContainer
        component={Paper}
        sx={{ width: "100%", overflowX: "auto", boxShadow: 3, borderRadius: 2 }}
      >
        <Table sx={{ minWidth: 800 }}>
          <TableHead sx={{ position: "sticky", top: 0, zIndex: 1 }}>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {[
                "Room No",
                "Patient",
                "Contact",
                "Doctor",
                "Appointment Time",
                "Duration (min)",
                "Status",
                "Notes",
                "Actions",
              ].map((headCell) => (
                <TableCell
                  key={headCell}
                  sx={{ color: "#fff", fontWeight: 600, whiteSpace: "nowrap" }}
                  align={headCell === "Room No" ? "left" : "right"}
                >
                  {headCell}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {appointments.map((row, index) => (
              <TableRow
                key={`${row.roomNo}-${index}`}
                sx={{
                  backgroundColor:
                    index % 2 === 0 ? "transparent" : "rgba(0,0,0,0.04)",
                  "&:hover": { backgroundColor: "rgba(25,118,210,0.08)" },
                }}
              >
                <TableCell>{row.roomNo}</TableCell>
                <TableCell align="right">{row.patientName}</TableCell>
                <TableCell align="right">{row.patientContact}</TableCell>
                <TableCell align="right">{row.doctorName}</TableCell>
                <TableCell align="right">{row.appointmentTime}</TableCell>
                <TableCell align="right">{row.duration}</TableCell>
                <TableCell align="right">
                  <Chip
                    label={row.status}
                    color={getStatusColor(row.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">{row.notes}</TableCell>
                <TableCell align="right">
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={0.5}
                    justifyContent="flex-end"
                  >
                    <Tooltip title="View">
                      <IconButton size="small" color="primary">
                        <PageviewOutlinedIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton size="small" color="secondary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardLayout>
  );
};

export default AdminAppointment;
