import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AUTH_API_URL } from "../config/api";

export const Login = ({ setAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      toast.warning("Please enter both Username and Password.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(`${AUTH_API_URL}/employees`, {
        params: { username: username.trim(), password },
      });

      if (res.data === true) {
        if (setAuthenticated) setAuthenticated(true, username.trim());
        navigate("/laptopList");
      } else {
        toast.error("Invalid username or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Could not connect to Sign-In microservice (:8083).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      {/* Left Hero Panel */}
      <Grid
        item
        xs={12}
        md={7}
        sx={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #134e4a 55%, #0d9488 100%)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 4, sm: 8, md: 10 },
          py: 6,
        }}
      >
        <Box sx={{ maxWidth: 540 }}>
          <Chip
            label="3 Spring Boot Microservices · MySQL · React 18"
            sx={{
              mb: 3,
              bgcolor: "rgba(45, 212, 191, 0.16)",
              color: "#5eead4",
              fontWeight: 700,
              border: "1px solid rgba(45, 212, 191, 0.35)",
            }}
          />
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ mb: 2, letterSpacing: -0.5, lineHeight: 1.15 }}
          >
            University Laptop Tracking System
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#cbd5e1", mb: 5, lineHeight: 1.7, fontSize: "1.05rem" }}
          >
            Track lab laptops across campus computer labs, issue hardware to lecture halls,
            and manage returns in real time across three decoupled Spring Boot microservices.
          </Typography>

          <Stack spacing={2.5}>
            {[
              {
                icon: <LaptopMacIcon sx={{ color: "#2dd4bf" }} />,
                title: "Laptop Tracker Service (:8080)",
                desc: "Register, filter by lab (PCLAB01–05, HALL-16A), edit specs, and track availability.",
              },
              {
                icon: <AssignmentTurnedInIcon sx={{ color: "#38bdf8" }} />,
                title: "Laptop Issuance Service (:8082)",
                desc: "Issue available laptops to halls and log return timestamps automatically.",
              },
              {
                icon: <VerifiedUserOutlinedIcon sx={{ color: "#a78bfa" }} />,
                title: "Employee Sign-In Service (:8083)",
                desc: "Dedicated staff registration and authentication microservice backed by MySQL.",
              },
            ].map((item) => (
              <Stack direction="row" spacing={2} alignItems="flex-start" key={item.title}>
                <Box
                  sx={{
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                    display: "flex",
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Grid>

      {/* Right Sign-In Card */}
      <Grid
        item
        xs={12}
        md={5}
        sx={{
          bgcolor: "#f8fafc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 3, sm: 6 },
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: { xs: 3.5, sm: 5 },
            width: "100%",
            maxWidth: 420,
            borderRadius: 3,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2.5,
              bgcolor: "#f0fdfa",
              color: "#0d9488",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2.5,
            }}
          >
            <LockOutlinedIcon />
          </Box>

          <Typography variant="h5" fontWeight={800} color="#0f172a" gutterBottom>
            Staff Sign In
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
            Enter your university staff credentials to access CampusTrack.
          </Typography>

          <Box component="form" onSubmit={handleLogin} noValidate>
            <Stack spacing={2.5}>
              <TextField
                id="lts-username"
                label="Username"
                fullWidth
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                id="lts-password"
                label="Password"
                fullWidth
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  py: 1.35,
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "1rem",
                  borderRadius: 2,
                  bgcolor: "#0d9488",
                  "&:hover": { bgcolor: "#0f766e" },
                }}
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>

              <Typography variant="body2" textAlign="center" color="text.secondary">
                New staff member?{" "}
                <Link
                  to="/register"
                  style={{ color: "#0d9488", fontWeight: 700, textDecoration: "none" }}
                >
                  Create an account
                </Link>
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Grid>

      <ToastContainer position="top-right" autoClose={3000} />
    </Grid>
  );
};
