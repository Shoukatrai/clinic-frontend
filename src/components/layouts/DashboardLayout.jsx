import * as React from "react";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import useMediaQuery from "@mui/material/useMediaQuery";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import DoorFrontIcon from "@mui/icons-material/DoorFront";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import { Avatar } from "@mui/material";
import { Logout } from "@mui/icons-material";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 220;
const miniDrawerWidth = 60;

export default function DashboardLayout({ children }) {
  const location = useLocation();
  const isDesktop = useMediaQuery("(min-width:768px)");
  const [open, setOpen] = React.useState(isDesktop);

  React.useEffect(() => {
    setOpen(isDesktop);
  }, [isDesktop]);

  const isActive = (path) => location.pathname === path;

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* APP BAR */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1300,
          backgroundColor: "#1976d2",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setOpen(!open)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ color: "white" }}>
              Dashboard
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <Typography>Welcome User!</Typography>
            <Avatar
              alt="User"
              sx={{ cursor: "pointer" }}
              src="/static/images/avatar/1.jpg"
            />
          </Box>
        </Toolbar>
      </AppBar>

      {/* DRAWER */}
      <Drawer
        variant={isDesktop ? "permanent" : "temporary"}
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          width: open ? drawerWidth : miniDrawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : miniDrawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#f5f5f5",
            transition: "width 0.3s",
          },
        }}
      >
        <Toolbar />

        {/* MENU LIST */}
        <List sx={{ flexGrow: 1 }}>
          {/* Home */}
          <ListItem
            component={Link}
            to="/admin_dashboard"
            button
            sx={{
              cursor: "pointer",
              backgroundColor: isActive("/admin_dashboard")
                ? "#1976d2"
                : "transparent",
              color: isActive("/admin_dashboard") ? "white" : "inherit",
              "&:hover": {
                backgroundColor: isActive("/admin_dashboard")
                  ? "#1976d2"
                  : "rgba(0,0,0,0.08)",
              },
            }}
          >
            <ListItemIcon
              sx={{ color: isActive("/admin_dashboard") ? "white" : "inherit" }}
            >
              <HomeIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Home" />}
          </ListItem>

          {/* Appointments */}
          <ListItem
            component={Link}
            to="/admin_appointments"
            button
            sx={{
              cursor: "pointer",
              backgroundColor: isActive("/admin_appointments")
                ? "#1976d2"
                : "transparent",
              color: isActive("/admin_appointments") ? "white" : "inherit",
              "&:hover": {
                backgroundColor: isActive("/admin_appointments")
                  ? "#1976d2"
                  : "rgba(0,0,0,0.08)",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: isActive("/admin_appointments") ? "white" : "inherit",
              }}
            >
              <EventAvailableIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Appointments" />}
          </ListItem>

          {/* Rooms */}
          <ListItem
            component={Link}
            to="/admin_rooms"
            button
            sx={{
              cursor: "pointer",
              backgroundColor: isActive("/admin_rooms")
                ? "#1976d2"
                : "transparent",
              color: isActive("/admin_rooms") ? "white" : "inherit",
              "&:hover": {
                backgroundColor: isActive("/admin_rooms")
                  ? "#1976d2"
                  : "rgba(0,0,0,0.08)",
              },
            }}
          >
            <ListItemIcon
              sx={{ color: isActive("/admin_rooms") ? "white" : "inherit" }}
            >
              <DoorFrontIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Rooms" />}
          </ListItem>

          {/* Doctors */}
          <ListItem
            component={Link}
            to="/admin_doctors"
            button
            sx={{
              cursor: "pointer",
              backgroundColor: isActive("/admin_doctors")
                ? "#1976d2"
                : "transparent",
              color: isActive("/admin_doctors") ? "white" : "inherit",
              "&:hover": {
                backgroundColor: isActive("/admin_doctors")
                  ? "#1976d2"
                  : "rgba(0,0,0,0.08)",
              },
            }}
          >
            <ListItemIcon
              sx={{ color: isActive("/admin_doctors") ? "white" : "inherit" }}
            >
              <MedicalServicesIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Doctors" />}
          </ListItem>
        </List>

        {/* LOGOUT */}
        <Box sx={{ mt: "auto" }}>
          <List>
            <ListItem
              component={Link}
              to="/"
              button
              sx={{
                cursor: "pointer",
                "&:hover": { backgroundColor: "rgba(0,0,0,0.08)" },
              }}
            >
              <ListItemIcon>
                <Logout />
              </ListItemIcon>
              {open && <ListItemText primary="Logout" />}
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* PAGE CONTENT */}
      <Box
        component="main"
        sx={{
          p: 2,
          transition: "margin 0.1s",
          overflow: "auto",
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
