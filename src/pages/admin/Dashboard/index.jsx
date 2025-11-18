import React from "react";
import DashboardLayout from "../../../components/layouts/DashboardLayout";
import { Box, Paper, Typography } from "@mui/material";

const AdminDashboard = () => {
  return (
    <DashboardLayout>
      {" "}
      <Box sx={{ p: 4 }}>
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h4" fontWeight={700}>
            Welcome, Admin 👋
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
            Here is your dashboard overview.
          </Typography>
        </Paper>

        {/* Add dashboard content below */}
      </Box>
    </DashboardLayout>
  );
};

export default AdminDashboard;
