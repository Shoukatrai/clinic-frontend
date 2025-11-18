import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Typography,
  Avatar,
  TextField,
  Tooltip,
  Button,
  Chip,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DashboardLayout from "../../../components/layouts/DashboardLayout";
import AddDoctorModal from "../../../components/modals/DoctorModal";
import axios from "axios";
import { apiEndPoint } from "../../../utils/apiEndPoints";

export default function Doctors() {
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [refresh, setRefresh] = useState(false);
  
  const fetchDoctors = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_URL}${apiEndPoint.getDoctos}`;
      const response = await axios.get(apiUrl);
      setDoctors(response.data.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, [refresh]);

  const filteredDoctors = doctors.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderSchedule = (schedule) => {
    if (!schedule || !schedule.length) return "-";
    return schedule
      .map((s) => `${s.day} ${s.startTime}–${s.endTime}`)
      .join(", ");
  };

  return (
    <DashboardLayout>
      <AddDoctorModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        setRefresh={setRefresh}
      />

      <Box sx={{ width: "100%" }}>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Doctors
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          spacing={2}
          mb={2}
        >
          <TextField
            label="Search Doctor"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ width: { xs: "100%", sm: "250px" } }}
          />

          <Button
            variant="contained"
            onClick={() => setOpenModal(true)}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            + Add Doctor
          </Button>
        </Stack>

        <TableContainer
          component={Paper}
          sx={{ borderRadius: 2, overflowX: "auto" }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Doctor</TableCell>
                <TableCell sx={{ color: "white" }}>Email</TableCell>
                <TableCell sx={{ color: "white" }}>Phone</TableCell>
                <TableCell sx={{ color: "white" }}>CNIC</TableCell>
                <TableCell sx={{ color: "white" }}>Specialty</TableCell>
                <TableCell sx={{ color: "white" }}>Schedule</TableCell>
                <TableCell sx={{ color: "white" }}>Status</TableCell>
                <TableCell sx={{ color: "white" }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor._id} hover>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Avatar src={doctor.avatar}>
                        {doctor.name.charAt(0)}
                      </Avatar>
                      <Typography>{doctor.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{doctor.email}</TableCell>
                  <TableCell>{doctor.contact}</TableCell>
                  <TableCell>{doctor.cnic || "-"}</TableCell>
                  <TableCell>{doctor.specialty}</TableCell>
                  <TableCell>{renderSchedule(doctor.schedule)}</TableCell>
                  <TableCell>
                    <Chip
                      label={doctor.status === "active" ? "Active" : "Inactive"}
                      color={doctor.status === "active" ? "success" : "warning"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="Edit">
                      <IconButton>
                        <EditIcon color="primary" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton>
                        <DeleteIcon color="error" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {filteredDoctors.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography>No doctors found</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </DashboardLayout>
  );
}
