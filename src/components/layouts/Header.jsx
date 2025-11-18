import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import MuiAppBar from "@mui/material/AppBar";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import Stack from "@mui/material/Stack";
import { Link } from "react-router";
import { styled } from "@mui/material/styles";

const AppBar = styled(MuiAppBar)({
  borderBottom: "1px solid #e0e0e0",
  boxShadow: "none",
  zIndex: 1201, // above drawer
});

const LogoContainer = styled("div")({
  height: 40,
  display: "flex",
  alignItems: "center",
  "& img": {
    maxHeight: 40,
  },
});

function DashboardHeader({ logo, title, menuOpen, onToggleMenu, children }) {
  const handleMenuToggle = React.useCallback(() => {
    onToggleMenu(!menuOpen);
  }, [menuOpen, onToggleMenu]);

  const renderMenuIcon = React.useCallback(
    (isExpanded) => (
      <Tooltip
        title={`${isExpanded ? "Collapse" : "Expand"} menu`}
        enterDelay={500}
      >
        <IconButton
          size="small"
          aria-label={`${isExpanded ? "Collapse" : "Expand"} navigation menu`}
          onClick={handleMenuToggle}
        >
          {isExpanded ? <MenuOpenIcon /> : <MenuIcon />}
        </IconButton>
      </Tooltip>
    ),
    [handleMenuToggle]
  );

  return (
    <AppBar color="inherit" position="absolute" sx={{ displayPrint: "none" }}>
      <Toolbar sx={{ backgroundColor: "inherit", mx: { xs: -1, sm: -2 } }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ width: "100%" }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            {renderMenuIcon(menuOpen)}
            <Link to="/" style={{ textDecoration: "none" }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                {logo && <LogoContainer>{logo}</LogoContainer>}
                {title && (
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#1976d2",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      lineHeight: 1,
                    }}
                  >
                    {title}
                  </Typography>
                )}
              </Stack>
            </Link>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1} ml="auto">
            {children}
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

DashboardHeader.propTypes = {
  logo: PropTypes.node,
  title: PropTypes.string,
  menuOpen: PropTypes.bool.isRequired,
  onToggleMenu: PropTypes.func.isRequired,
  children: PropTypes.node,
};

export default DashboardHeader;
