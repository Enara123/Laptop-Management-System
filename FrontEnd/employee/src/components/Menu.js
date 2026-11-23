import React, { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation, useNavigate } from "react-router-dom";
import TemporaryDrawer from "./sidebar";

const NAV_LINKS = [
  { label: "Inventory", path: "/laptopList" },
  { label: "Add Laptop", path: "/addlaptop" },
  { label: "Allocate", path: "/allocatelaptop" },
  { label: "Return", path: "/returnlaptop" },
  { label: "Team", path: "/about" },
];

export default function Menu({ onLogout }) {
  const [state, setState] = useState({ left: false });
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = sessionStorage.getItem("lts_username") || "Staff";

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setState({ ...state, [anchor]: open });
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#0f172a" }}>
        <Toolbar sx={{ maxWidth: 1320, width: "100%", mx: "auto" }}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 1.5 }}
            onClick={toggleDrawer("left", true)}
          >
            <MenuIcon />
          </IconButton>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            onClick={() => navigate("/laptopList")}
            sx={{ cursor: "pointer", mr: 4 }}
          >
            <LaptopMacIcon sx={{ color: "#2dd4bf" }} />
            <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: -0.3 }}>
              CampusTrack
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={0.5}
            sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}
          >
            {NAV_LINKS.map((item) => {
              const active =
                location.pathname.toLowerCase() === item.path.toLowerCase();
              return (
                <Button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  sx={{
                    textTransform: "none",
                    fontWeight: active ? 700 : 500,
                    color: active ? "#2dd4bf" : "#cbd5e1",
                    bgcolor: active ? "rgba(45, 212, 191, 0.12)" : "transparent",
                    borderRadius: 2,
                    px: 1.75,
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.08)",
                      color: "#ffffff",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <Chip
              label={`Staff: ${currentUser}`}
              size="small"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                bgcolor: "rgba(255,255,255,0.1)",
                color: "#e2e8f0",
                fontWeight: 600,
              }}
            />
            <Button
              variant="outlined"
              size="small"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: "#e2e8f0",
                borderColor: "rgba(255,255,255,0.28)",
                "&:hover": {
                  borderColor: "#ffffff",
                  bgcolor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              Log Out
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>
      <TemporaryDrawer
        state={state}
        setState={setState}
        toggleDrawer={toggleDrawer}
      />
    </Box>
  );
}
