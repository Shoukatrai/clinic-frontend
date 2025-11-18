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
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { apiEndPoint } from "../../utils/apiEndPoints";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { toastAlert } from "../../utils/toastAlert";
import { useState } from "react";

export default function AddRoomModal({ open, handleClose, setRefresh }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      roomNo: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const apiUrl = `${import.meta.env.VITE_API_URL}${apiEndPoint.addRoom}`;
      const response = await axios.post(apiUrl, data);
      console.log("Room added:", response.data);
      reset();
      handleClose();
      toastAlert({ type: "success", message: "Room added!" });
      setLoading(false);
      setRefresh((prev) => !prev);
    } catch (err) {
      console.error("Error adding doctor:", err);
      setLoading(false);
      toastAlert({
        type: "error",
        message: err.message || "Failed to add Room!",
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
            Add New Room
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
              <Controller
                name="roomNo"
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

              <Stack
                direction={isMobile ? "column" : "row"}
                spacing={2}
                justifyContent="flex-end"
              >
                <Button variant="outlined" onClick={handleClose}>
                  Cancel
                </Button>
                <Button variant="contained" type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Room"}
                </Button>
              </Stack>
            </Stack>
          </form>
        </Box>
      </Fade>
    </Modal>
  );
}
