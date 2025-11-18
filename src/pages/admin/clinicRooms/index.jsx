import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../components/layouts/DashboardLayout";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  TableContainer,
  Tooltip,
  Typography,
  TextField,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import PageviewOutlinedIcon from "@mui/icons-material/PageviewOutlined";
import AddRoomModal from "../../../components/modals/RoomModal";
import { apiEndPoint } from "../../../utils/apiEndPoints";
import axios from "axios";

const Rooms = () => {
  const [open, setOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");

  const fetchRooms = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_API_URL}${apiEndPoint.getRooms}`;
      const response = await axios.get(apiUrl);
      console.log("Rooms fetched:", response.data.data);
      setRooms(response.data.data);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [refresh]);

  const handleClose = () => setOpen(false);

  // Filter rooms based on search query
  const filteredRooms = rooms.filter((room) => {
    const roomNo = room.roomNo?.toLowerCase() || "";
    const currentAppointment = room.currentAppointment?.toLowerCase() || "";
    const currentAssignedDoctor =
      room.currentAssignedDoctor?.toLowerCase() || "";

    return (
      roomNo.includes(search.toLowerCase()) ||
      currentAppointment.includes(search.toLowerCase()) ||
      currentAssignedDoctor.includes(search.toLowerCase())
    );
  });

  return (
    <DashboardLayout>
      <AddRoomModal
        open={open}
        handleClose={handleClose}
        setRefresh={setRefresh}
      />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        mb={3}
      >
        <Typography variant="h5" fontWeight={600}>
          Rooms
        </Typography>

        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            placeholder="Search by room, appointment, doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Tooltip title="Reload data" placement="top">
            <IconButton
              size="medium"
              color="primary"
              onClick={() => setRefresh((prev) => !prev)}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>

          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
          >
            Create
          </Button>
        </Stack>
      </Stack>

      <TableContainer
        component={Paper}
        sx={{ width: "100%", overflowX: "auto", boxShadow: 3, borderRadius: 2 }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ position: "sticky", top: 0, zIndex: 1 }}>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {[
                "Room No",
                "Appointment Count",
                "Current Appointment",
                "Current Assigned Doctor",
                "Next Available Time",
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
            {filteredRooms.length > 0 ? (
              filteredRooms.map((row, index) => (
                <TableRow
                  key={row._id || index}
                  sx={{
                    backgroundColor:
                      index % 2 === 0 ? "transparent" : "rgba(0,0,0,0.04)",
                    "&:hover": { backgroundColor: "rgba(25,118,210,0.08)" },
                  }}
                >
                  <TableCell>{row.roomNo}</TableCell>
                  <TableCell align="center">{row?.appointmentCount}</TableCell>
                  <TableCell align="center">{row.currentAppointment || "-"}</TableCell>
                  <TableCell align="center">
                    {row.currentAssignedDoctor || "-"}
                  </TableCell>
                  <TableCell align="center">{row.nextAvailableTime || "-"}</TableCell>
                  <TableCell align="center">
                    <Chip
                      label={row.status || "-"}
                      color={row.status === "Occupied" ? "error" : "success"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">{row.notes || "-"}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="View">
                      <IconButton size="small" color="primary">
                        <PageviewOutlinedIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Typography>No rooms found</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardLayout>
  );
};

export default Rooms;
