import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { TRACKER_API_URL } from "../config/api";

export default function UpdateLaptop({ laptopCode, open, onClose, onUpdated }) {
  const [brand, setBrand] = useState("");
  const [hddType, setHddType] = useState("");
  const [totalSpace, setTotalSpace] = useState("");
  const [ramSize, setRamSize] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!laptopCode) return;
    let active = true;
    axios
      .get(`${TRACKER_API_URL}/laptops`, { params: { lapCode: laptopCode } })
      .then((res) => {
        if (active && res.data) {
          setBrand(res.data.brand || "");
          setHddType(res.data.hddType || "");
          setTotalSpace(res.data.totalSpace ?? "");
          setRamSize(res.data.ramSize ?? "");
        }
      })
      .catch((err) => console.error("Failed to fetch laptop details:", err));

    return () => {
      active = false;
    };
  }, [laptopCode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`${TRACKER_API_URL}/laptops`, {
        laptopCode,
        brand: brand.trim(),
        hddType: hddType.trim(),
        totalSpace,
        ramSize,
      });
      if (onUpdated) onUpdated();
    } catch (err) {
      console.error("Failed to update laptop:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={Boolean(open)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" fontWeight={800} color="#0f172a">
          Edit Laptop Specifications
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace" }}>
          Asset Code: {laptopCode}
        </Typography>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={2} sx={{ pt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Brand"
                fullWidth
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Storage Type (SSD / HDD)"
                fullWidth
                required
                value={hddType}
                onChange={(e) => setHddType(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Total Space (GB)"
                type="number"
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
                fullWidth
                required
                value={ramSize}
                onChange={(e) => setRamSize(e.target.value)}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: "none", fontWeight: 600 }}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={saving}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              px: 3,
              bgcolor: "#0d9488",
              "&:hover": { bgcolor: "#0f766e" },
            }}
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
