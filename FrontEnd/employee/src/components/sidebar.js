import * as React from "react";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useLocation, useNavigate } from "react-router-dom";

const MENU_ITEMS = [
  { label: "Laptop Inventory", path: "/laptopList", icon: <ListIcon /> },
  { label: "Add Laptop", path: "/addlaptop", icon: <AddCircleOutlineIcon /> },
  { label: "Allocate Laptop", path: "/allocatelaptop", icon: <AssignmentTurnedInIcon /> },
  { label: "Return Laptop", path: "/returnlaptop", icon: <AssignmentReturnIcon /> },
  { label: "About Team", path: "/about", icon: <InfoOutlinedIcon /> },
];

export default function TemporaryDrawer({ state, toggleDrawer }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer anchor="left" open={state.left} onClose={toggleDrawer("left", false)}>
      <Box
        sx={{ width: 265, height: "100%", bgcolor: "#ffffff" }}
        role="presentation"
        onClick={toggleDrawer("left", false)}
        onKeyDown={toggleDrawer("left", false)}
      >
        <Box sx={{ p: 2.5, bgcolor: "#0f172a", color: "#ffffff" }}>
          <Typography variant="subtitle1" fontWeight={800}>
            CampusTrack
          </Typography>
          <Typography variant="caption" sx={{ color: "#94a3b8" }}>
            University Laptop Tracking System
          </Typography>
        </Box>
        <Divider />
        <List sx={{ px: 1, pt: 1.5 }}>
          {MENU_ITEMS.map((item) => {
            const active =
              location.pathname.toLowerCase() === item.path.toLowerCase();
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  selected={active}
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    "&.Mui-selected": {
                      bgcolor: "#f0fdfa",
                      color: "#0f766e",
                      "& .MuiListItemIcon-root": { color: "#0d9488" },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: "#64748b" }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ fontWeight: active ? 700 : 500, fontSize: "0.92rem" }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
}
