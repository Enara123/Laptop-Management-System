import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { LAB_OPTIONS, TRACKER_API_URL } from "../config/api";
import DialogBox from "./DialogBox";

export default function AddLaptop() {
  const [labCode, setLabCode] = useState("");
  const [lapCode, setLapCode] = useState("");
  const [brand, setBrand] = useState("");
  const [hddType, setHddType] = useState("");
  const [totalSpace, setTotalSpace] = useState("");
  const [ramSize, setRamSize] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const fullCodePreview =
    labCode && lapCode ? `${labCode}-${lapCode.trim()}` : "Select Lab & Code";

  const validate = () => {
    if (!labCode) {
      toast.warning("Please select a lab.");
      return false;
    }
    if (!lapCode.trim() || !brand.trim() || !hddType.trim() || !totalSpace || !ramSize) {
      toast.warning("All fields are required.");
      return false;
    }
    if (Number.isNaN(Number(totalSpace)) || Number(totalSpace) <= 0) {
      toast.warning("Total space must be a positive number.");
      return false;
    }
    if (Number.isNaN(Number(ramSize)) || Number(ramSize) <= 0) {
      toast.warning("RAM size must be a positive number.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const laptopCode = `${labCode}-${lapCode.trim()}`;
      const checkRes = await axios.get(`${TRACKER_API_URL}/laptops`, {
        params: { lapCode: laptopCode },
      });
      if (checkRes.data) {
        toast.warning(`Laptop code "${laptopCode}" already exists.`);
        return;
      }

      const registerRes = await axios.post(`${TRACKER_API_URL}/laptops`, {
        laptopCode,
        brand: brand.trim(),
        hddType: hddType.trim(),
        totalSpace: Number(totalSpace),
        ramSize: Number(ramSize),
      });

      if (registerRes.data) {
        setDialogOpen(true);
      } else {
        toast.error("Failed to register laptop.");
      }
    } catch (err) {
      console.error("Add laptop error:", err);
      toast.error("Could not connect to Laptop Tracker service.");
    }
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setLabCode("");
    setLapCode("");
    setBrand("");
    setHddType("");
    setTotalSpace("");
    setRamSize("");
  };

  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "calc(100vh - 64px)", py: 5 }}>
      <Container maxWidth="md">
        <Paper
          elevation={3}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            borderTop: "4px solid #0d9488",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={1.5}
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography variant="h5" fontWeight={800} color="#0f172a">
                Register New Laptop
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add a new laptop asset to the university lab inventory database.
              </Typography>
            </Box>
            <Chip
              label={fullCodePreview}
              sx={{
                fontFamily: "monospace",
                fontWeight: 700,
                bgcolor: "#f0fdfa",
                color: "#0f766e",
                border: "1px solid #99f6e4",
              }}
            />
          </Stack>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel id="add-lab-label">Campus Lab</InputLabel>
                  <Select
                    labelId="add-lab-label"
                    value={labCode}
                    label="Campus Lab"
                    onChange={(e) => setLabCode(e.target.value)}
                  >
                    {LAB_OPTIONS.map((lab) => (
                      <MenuItem key={lab} value={lab}>
                        {lab}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Laptop Unit Number"
                  placeholder="e.g., L01"
                  fullWidth
                  required
                  value={lapCode}
                  onChange={(e) => setLapCode(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Brand & Model"
                  placeholder="e.g., Dell Latitude 5430"
                  fullWidth
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Storage Type"
                  placeholder="NVMe SSD / SATA SSD / HDD"
                  fullWidth
                  required
                  value={hddType}
                  onChange={(e) => setHddType(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Total Storage (GB)"
                  type="number"
                  placeholder="512"
                  fullWidth
                  required
                  value={totalSpace}
                  onChange={(e) => setTotalSpace(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="RAM Size (GB)"
                  type="number"
                  placeholder="16"
                  fullWidth
                  required
                  value={ramSize}
                  onChange={(e) => setRamSize(e.target.value)}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<AddCircleOutlineIcon />}
                sx={{
                  bgcolor: "#0d9488",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                  px: 4,
                  "&:hover": { bgcolor: "#0f766e" },
                }}
              >
                Add to Inventory
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>

      <DialogBox
        open={dialogOpen}
        handleClose={handleDialogClose}
        message="Laptop Added Successfully"
      />
      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
}
