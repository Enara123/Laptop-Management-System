import React, { useEffect, useState } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ISSUANCE_API_URL, LAB_OPTIONS, TRACKER_API_URL } from "../config/api";
import DialogBox from "./DialogBox";

export const AllocateLaptop = () => {
  const [laptopCode, setLaptopCode] = useState("");
  const [issuedTo, setIssuedTo] = useState("");
  const [labCode, setLabCode] = useState("");
  const [records, setRecords] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  useEffect(() => {
    axios
      .get(`${TRACKER_API_URL}/laptops/available`, { params: { labName: labCode } })
      .then((res) => setRecords(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to fetch available laptops:", err));
  }, [labCode]);

  const allocateLaptop = async (event) => {
    event.preventDefault();
    if (!laptopCode.trim() || !issuedTo.trim()) {
      toast.warning("Select a laptop and enter the target Hall Number.");
      return;
    }

    try {
      await axios.post(`${ISSUANCE_API_URL}/allocations`, {
        laptopCode: laptopCode.trim(),
        issuedTo: issuedTo.trim(),
      });
      await axios.put(`${TRACKER_API_URL}/laptops/${encodeURIComponent(laptopCode.trim())}`);
      setRecords((prev) => prev.filter((item) => item.laptopCode !== laptopCode.trim()));
      setDialogOpen(true);
    } catch (err) {
      console.error("Allocation error:", err);
      toast.error("Failed to allocate laptop. Ensure both microservices are running.");
    }
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setLaptopCode("");
    setIssuedTo("");
  };

  const paginatedRecords = records.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "calc(100vh - 64px)", py: 4 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight={800} color="#0f172a">
            Allocate Laptop
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select an available unit and issue it to a lecture hall via the Issuance microservice (:8082).
          </Typography>
        </Box>

        <Grid container spacing={3} alignItems="flex-start">
          {/* Left: Available Laptops Table */}
          <Grid item xs={12} lg={8}>
            <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden" }}>
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 2,
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Typography variant="subtitle1" fontWeight={700} color="#0f172a">
                    Available Laptops
                  </Typography>
                  <Chip
                    size="small"
                    label={`${records.length} Ready`}
                    sx={{ bgcolor: "#ecfdf5", color: "#047857", fontWeight: 700 }}
                  />
                </Stack>

                <FormControl size="small" sx={{ minWidth: 200 }}>
                  <InputLabel id="alloc-lab-label">Filter by Lab</InputLabel>
                  <Select
                    labelId="alloc-lab-label"
                    value={labCode}
                    label="Filter by Lab"
                    onChange={(e) => {
                      setLabCode(e.target.value);
                      setPage(0);
                    }}
                  >
                    <MenuItem value="">All Labs</MenuItem>
                    {LAB_OPTIONS.map((lab) => (
                      <MenuItem key={lab} value={lab}>
                        {lab}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#f8fafc" }}>
                      <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                        LAPTOP CODE
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                        BRAND
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                        SPECS
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                        ACTION
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedRecords.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} align="center" sx={{ py: 5 }}>
                          <Typography color="text.secondary">
                            No available laptops in this lab.
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedRecords.map((row) => {
                        const selected = laptopCode === row.laptopCode;
                        return (
                          <TableRow
                            key={row.laptopCode}
                            hover
                            selected={selected}
                            sx={{ "&:last-child td": { borderBottom: 0 } }}
                          >
                            <TableCell sx={{ fontWeight: 700, fontFamily: "monospace" }}>
                              {row.laptopCode}
                            </TableCell>
                            <TableCell>{row.brand}</TableCell>
                            <TableCell>
                              {row.ramSize} GB RAM · {row.totalSpace} GB {row.hddType}
                            </TableCell>
                            <TableCell align="right">
                              <Button
                                size="small"
                                variant={selected ? "contained" : "outlined"}
                                onClick={() => setLaptopCode(row.laptopCode)}
                                sx={{
                                  textTransform: "none",
                                  fontWeight: 700,
                                  borderRadius: 2,
                                }}
                              >
                                {selected ? "Selected" : "Select"}
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <TablePagination
                component="div"
                count={records.length}
                page={page}
                onPageChange={(_, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
                rowsPerPageOptions={[5, 8, 15]}
              />
            </Paper>
          </Grid>

          {/* Right: Issuance Form */}
          <Grid item xs={12} lg={4}>
            <Paper
              elevation={3}
              sx={{ p: 3.5, borderRadius: 3, borderTop: "4px solid #0284c7" }}
            >
              <Typography variant="h6" fontWeight={800} color="#0f172a" gutterBottom>
                Issuance Details
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Assign the selected laptop to a destination hall or staff member.
              </Typography>

              <Box component="form" onSubmit={allocateLaptop} noValidate>
                <Stack spacing={2.5}>
                  <TextField
                    label="Laptop Code"
                    fullWidth
                    required
                    value={laptopCode}
                    onChange={(e) => setLaptopCode(e.target.value)}
                    placeholder="Select from table or type code"
                  />
                  <TextField
                    label="Destination Hall / Recipient"
                    fullWidth
                    required
                    value={issuedTo}
                    onChange={(e) => setIssuedTo(e.target.value)}
                    placeholder="e.g., HALL-14B"
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    startIcon={<AssignmentTurnedInIcon />}
                    sx={{
                      py: 1.25,
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: 2,
                      bgcolor: "#0284c7",
                      "&:hover": { bgcolor: "#0369a1" },
                    }}
                  >
                    Allocate Laptop
                  </Button>
                </Stack>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <DialogBox
        open={dialogOpen}
        handleClose={handleDialogClose}
        message="Laptop Allocated Successfully"
      />
      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
};
