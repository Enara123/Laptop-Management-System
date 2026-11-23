import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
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
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AssignmentLateOutlinedIcon from "@mui/icons-material/AssignmentLateOutlined";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { LAB_OPTIONS, TRACKER_API_URL } from "../config/api";
import UpdateLaptop from "./UpdateLaptop";

export default function LaptopList() {
  const [selectedLaptopCode, setSelectedLaptopCode] = useState(null);
  const [labCode, setLabCode] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();

  const fetchLaptops = useCallback(async (lab = "ALL") => {
    setLoading(true);
    try {
      const url =
        lab && lab !== "ALL"
          ? `${TRACKER_API_URL}/laptops?labName=${encodeURIComponent(lab)}`
          : `${TRACKER_API_URL}/laptops`;
      const res = await axios.get(url);
      setRecords(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load laptops:", err);
      toast.error("Failed to fetch laptops from Laptop Tracker (:8080).");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLaptops(labCode);
  }, [fetchLaptops, labCode]);

  const deleteLaptop = async (code) => {
    if (!window.confirm(`Are you sure you want to delete laptop "${code}"?`)) {
      return;
    }
    try {
      await axios.delete(`${TRACKER_API_URL}/laptops/${encodeURIComponent(code)}`);
      setRecords((prev) => prev.filter((item) => item.laptopCode !== code));
      toast.success(`Laptop ${code} deleted.`);
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Failed to delete laptop.");
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return records;
    return records.filter((row) =>
      [row.laptopCode, row.brand, row.hddType]
        .filter(Boolean)
        .some((val) => val.toLowerCase().includes(q))
    );
  }, [records, searchQuery]);

  const paginatedRecords = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredRecords.slice(start, start + rowsPerPage);
  }, [filteredRecords, page, rowsPerPage]);

  const availableCount = records.filter((r) => r.status === 1).length;
  const allocatedCount = records.filter((r) => r.status === 0).length;

  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "calc(100vh - 64px)", py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800} color="#0f172a">
              Registered Laptops
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Real-time university lab inventory synced with the Laptop Tracker microservice.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddCircleOutlineIcon />}
            onClick={() => navigate("/addlaptop")}
            sx={{
              bgcolor: "#0d9488",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              px: 2.5,
              "&:hover": { bgcolor: "#0f766e" },
            }}
          >
            Add Laptop
          </Button>
        </Stack>

        {/* KPI Cards */}
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#f0fdfa", color: "#0d9488" }}>
                  <LaptopMacIcon />
                </Box>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    TOTAL INVENTORY
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#0f172a">
                    {records.length}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#ecfdf5", color: "#059669" }}>
                  <CheckCircleOutlineIcon />
                </Box>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    AVAILABLE IN LAB
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#0f172a">
                    {availableCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#fef3c7", color: "#d97706" }}>
                  <AssignmentLateOutlinedIcon />
                </Box>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    CURRENTLY ALLOCATED
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#0f172a">
                    {allocatedCount}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Filter + Data Table */}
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
            <TextField
              size="small"
              placeholder="Search by code, brand, or storage type..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(0);
              }}
              sx={{ width: { xs: "100%", sm: 340 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel id="lab-filter-label">Filter by Lab</InputLabel>
              <Select
                labelId="lab-filter-label"
                value={labCode}
                label="Filter by Lab"
                onChange={(e) => {
                  setLabCode(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="ALL">All Campus Labs</MenuItem>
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
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem" }}>
                    LAPTOP CODE
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem" }}>
                    BRAND
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem" }}>
                    STORAGE
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem" }}>
                    RAM
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem" }}>
                    STATUS
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem" }}>
                    ACTIONS
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                      <CircularProgress size={32} />
                    </TableCell>
                  </TableRow>
                ) : paginatedRecords.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                      <Typography variant="body1" fontWeight={600} color="text.secondary">
                        No laptops found for this filter.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRecords.map((row) => (
                    <TableRow key={row.laptopCode} hover sx={{ "&:last-child td": { borderBottom: 0 } }}>
                      <TableCell sx={{ fontWeight: 700, fontFamily: "monospace", color: "#0f172a" }}>
                        {row.laptopCode}
                      </TableCell>
                      <TableCell>{row.brand}</TableCell>
                      <TableCell>
                        {row.totalSpace} GB ({row.hddType})
                      </TableCell>
                      <TableCell>{row.ramSize} GB</TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={row.status === 1 ? "Available" : "Allocated"}
                          sx={{
                            fontWeight: 700,
                            bgcolor: row.status === 1 ? "#ecfdf5" : "#fef3c7",
                            color: row.status === 1 ? "#047857" : "#b45309",
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="Edit Laptop">
                          <IconButton
                            size="small"
                            color="primary"
                            aria-label={`edit-${row.laptopCode}`}
                            onClick={() => setSelectedLaptopCode(row.laptopCode)}
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Laptop">
                          <IconButton
                            size="small"
                            color="error"
                            aria-label={`delete-${row.laptopCode}`}
                            onClick={() => deleteLaptop(row.laptopCode)}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={filteredRecords.length}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Paper>
      </Container>

      {selectedLaptopCode && (
        <UpdateLaptop
          laptopCode={selectedLaptopCode}
          open={Boolean(selectedLaptopCode)}
          onClose={() => setSelectedLaptopCode(null)}
          onUpdated={() => {
            setSelectedLaptopCode(null);
            fetchLaptops(labCode);
            toast.success("Laptop specifications updated.");
          }}
        />
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
}
