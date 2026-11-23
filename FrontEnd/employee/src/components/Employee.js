import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { AUTH_API_URL } from "../config/api";

export default function Employee() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const phoneno = /^\d{10}$/;
    const emailValid =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

    if (!name.trim() || !telephone.trim() || !email.trim() || !username.trim() || !password) {
      toast.warning("All fields are required.");
      return false;
    }
    if (!phoneno.test(telephone.trim())) {
      toast.warning("Telephone must be 10 digits (e.g., 0771234567).");
      return false;
    }
    if (!emailValid.test(email.trim())) {
      toast.warning("Please enter a valid email address.");
      return false;
    }
    if (password !== confirmPassword) {
      toast.warning("Passwords do not match.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const checkRes = await axios.get(`${AUTH_API_URL}/employees`, {
        params: { username: username.trim() },
      });
      if (checkRes.data) {
        toast.warning("Username is already taken.");
        setSubmitting(false);
        return;
      }

      const newUser = {
        name: name.trim(),
        telephone: telephone.trim(),
        email: email.trim(),
        username: username.trim(),
        password,
      };
      const registerRes = await axios.post(`${AUTH_API_URL}/employees`, newUser);

      if (registerRes.data) {
        toast.success("Registration successful! Please sign in.");
        setTimeout(() => navigate("/"), 700);
      } else {
        toast.error("Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      toast.error("Could not connect to Sign-In microservice.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      <Grid
        item
        xs={12}
        md={5}
        sx={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #134e4a 55%, #0d9488 100%)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 4, sm: 7 },
          py: 6,
        }}
      >
        <Chip
          label="Staff Onboarding"
          sx={{
            alignSelf: "flex-start",
            mb: 2.5,
            bgcolor: "rgba(45, 212, 191, 0.16)",
            color: "#5eead4",
            fontWeight: 700,
          }}
        />
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Register for CampusTrack
        </Typography>
        <Typography variant="body1" sx={{ color: "#cbd5e1", lineHeight: 1.7 }}>
          Create your lab staff account to manage laptop inventory, allocate devices to
          lecture halls, and track equipment returns.
        </Typography>
      </Grid>

      <Grid
        item
        xs={12}
        md={7}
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
          sx={{ p: { xs: 3, sm: 5 }, width: "100%", maxWidth: 560, borderRadius: 3 }}
        >
          <Typography variant="h5" fontWeight={800} color="#0f172a" gutterBottom>
            Create Staff Account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Fill in your details below to register with the Sign-In Microservice.
          </Typography>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Full Name"
                  fullWidth
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Telephone (10 digits)"
                  placeholder="0771234567"
                  fullWidth
                  required
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email Address"
                  type="email"
                  fullWidth
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Username"
                  fullWidth
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Confirm Password"
                  type="password"
                  fullWidth
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </Grid>
            </Grid>

            <Stack spacing={2} sx={{ mt: 3 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                startIcon={<PersonAddAlt1Icon />}
                disabled={submitting}
                sx={{
                  py: 1.3,
                  fontWeight: 700,
                  textTransform: "none",
                  borderRadius: 2,
                  bgcolor: "#0d9488",
                  "&:hover": { bgcolor: "#0f766e" },
                }}
              >
                {submitting ? "Creating Account..." : "Register Account"}
              </Button>
              <Typography variant="body2" textAlign="center" color="text.secondary">
                Already have an account?{" "}
                <Link
                  to="/"
                  style={{ color: "#0d9488", fontWeight: 700, textDecoration: "none" }}
                >
                  Sign In
                </Link>
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Grid>

      <ToastContainer position="top-right" autoClose={3000} />
    </Grid>
  );
}
