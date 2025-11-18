import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import useMediaQuery from "@mui/material/useMediaQuery";

const DRAWER_WIDTH = 240;
const MINI_DRAWER_WIDTH = 60;

export default function DashboardSidebar({
  expanded = true,
  setExpanded,
  disableCollapsibleSidebar = false,
  container,
  children,
}) {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const mini = !disableCollapsibleSidebar && !expanded;
  const drawerWidth = mini ? MINI_DRAWER_WIDTH : DRAWER_WIDTH;

  const drawerPaperStyles = {
    width: drawerWidth,
    boxSizing: "border-box",
    backgroundImage: "none",
    transition: "width 0.25s ease",
    padding: "16px",
  };

  return (
    <Drawer
      container={container}
      variant={isDesktop ? "permanent" : "temporary"}
      open={expanded}
      onClose={() => setExpanded(false)}
      ModalProps={{ keepMounted: !isDesktop }}
      sx={{ "& .MuiDrawer-paper": drawerPaperStyles }}
    >
      <Toolbar />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflowY: "auto",
          px: mini ? 1 : 2,
        }}
      >
        {children}
      </Box>
    </Drawer>
  );
}

DashboardSidebar.propTypes = {
  container: PropTypes.any,
  disableCollapsibleSidebar: PropTypes.bool,
  expanded: PropTypes.bool,
  setExpanded: PropTypes.func.isRequired,
  children: PropTypes.node,
};
