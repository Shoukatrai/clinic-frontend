import * as React from "react";
import {
  Backdrop,
  Box,
  Modal,
  Fade,
  Button,
  Typography,
  TextField,
  MenuItem,
  Grid,
  Stack,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import axios from "axios";
import { apiEndPoint } from "../../utils/apiEndPoints";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { toastAlert } from "../../utils/toastAlert";

export default function AddDoctorModal({ open, handleClose, setRefresh }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [loading, setLoading] = React.useState(false);
  const specialities = [
    "Cardiologist",
    "Dermatologist",
    "Orthopedic",
    "Neurologist",
    "Physician",
    "ENT Specialist",
  ];

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      contact: "",
      specialty: "",
      status: "active",
      schedule: [{ day: "Mon", startTime: "10:00 AM", endTime: "08:00 PM" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "schedule",
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const apiUrl = `${import.meta.env.VITE_API_URL}${apiEndPoint.addDoctor}`;
      const response = await axios.post(apiUrl, data);
      console.log("Doctor added:", response.data);
      reset();
      handleClose();
      toastAlert({ type: "success", message: "Doctor added successfully" });
      setLoading(false);
      setRefresh((prev) => !prev);
    } catch (err) {
      console.error("Error adding doctor:", err);
      setLoading(false);
      toastAlert({
        type: "error",
        message: err.message || "Failed to add doctor",
      });
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{ backdrop: { timeout: 500 } }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "95%", sm: 600 },
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            maxHeight: "90vh",
            overflowY: "auto",
          }}
        >
          <Typography variant="h6" fontWeight={600} mb={2} color="primary">
            Add New Doctor
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
              <Controller
                name="name"
                control={control}
                rules={{ required: "Full name is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Full Name"
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />

              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="email"
                    label="Email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                )}
              />

              <Controller
                name="contact"
                control={control}
                rules={{ required: "Contact number is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Contact Number"
                    error={!!errors.contact}
                    helperText={errors.contact?.message}
                  />
                )}
              />

              <Controller
                name="specialty"
                control={control}
                rules={{ required: "Specialty is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    select
                    label="Specialty"
                    error={!!errors.specialty}
                    helperText={errors.specialty?.message}
                  >
                    {specialities.map((spec) => (
                      <MenuItem key={spec} value={spec}>
                        {spec}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />

              <Typography fontWeight={600}>Schedule</Typography>
              <Stack spacing={1}>
                {fields.map((item, index) => (
                  <Grid
                    container
                    spacing={isMobile ? 1 : 2}
                    key={item.id}
                    alignItems="center"
                  >
                    <Grid item xs={12} sm={3}>
                      <Controller
                        name={`schedule.${index}.day`}
                        control={control}
                        render={({ field }) => (
                          <TextField {...field} select fullWidth label="Day">
                            {[
                              "Mon",
                              "Tue",
                              "Wed",
                              "Thu",
                              "Fri",
                              "Sat",
                              "Sun",
                            ].map((day) => (
                              <MenuItem key={day} value={day}>
                                {day}
                              </MenuItem>
                            ))}
                          </TextField>
                        )}
                      />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Controller
                        name={`schedule.${index}.startTime`}
                        control={control}
                        render={({ field }) => (
                          <TextField {...field} fullWidth label="Start Time" />
                        )}
                      />
                    </Grid>
                    <Grid item xs={6} sm={4}>
                      <Controller
                        name={`schedule.${index}.endTime`}
                        control={control}
                        render={({ field }) => (
                          <TextField {...field} fullWidth label="End Time" />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={1}>
                      <IconButton
                        color="error"
                        onClick={() => remove(index)}
                        sx={{ mt: isMobile ? 1 : 0 }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                ))}
              </Stack>

              <Button
                startIcon={<AddIcon />}
                onClick={() =>
                  append({
                    day: "Mon",
                    startTime: "10:00 AM",
                    endTime: "08:00 PM",
                  })
                }
              >
                Add Day
              </Button>

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <TextField {...field} fullWidth select label="Status">
                    <MenuItem value="active">Active</MenuItem>
                    <MenuItem value="inactive">Inactive</MenuItem>
                  </TextField>
                )}
              />

              <Stack
                direction={isMobile ? "column" : "row"}
                spacing={2}
                justifyContent="flex-end"
              >
                <Button variant="outlined" onClick={handleClose}>
                  Cancel
                </Button>
                <Button variant="contained" type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Doctor"}
                </Button>
              </Stack>
            </Stack>
          </form>
        </Box>
      </Fade>
    </Modal>
  );
}
