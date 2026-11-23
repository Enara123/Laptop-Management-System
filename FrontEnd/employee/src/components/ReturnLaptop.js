import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ISSUANCE_API_URL, TRACKER_API_URL } from "../config/api";
import DialogBox from "./DialogBox";

export const ReturnLaptop = () => {
  const [records, setRecords] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    axios
      .get(`${ISSUANCE_API_URL}/allocations`)
      .then((res) => setRecords(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to fetch allocations:", err));
  }, []);

  const returnLaptop = async (laptopCode, issuedDateTime) => {
    if (!window.confirm(`Confirm return of laptop "${laptopCode}"?`)) {
      return;
    }

    const returnedDateTime = new Date()
      .toISOString()
      .replace("T", " ")
      .slice(0, 19);

    try {
      await axios.put(`${ISSUANCE_API_URL}/allocations`, {
        laptopCode,
        issuedDateTime,
        returnedDateTime,
      });
      await axios.put(`${TRACKER_API_URL}/laptops/${encodeURIComponent(laptopCode)}`);
      setRecords((prev) => prev.filter((item) => item.laptopCode !== laptopCode));
      setDialogOpen(true);
    } catch (err) {
      console.error("Return error:", err);
      toast.error("Failed to log laptop return.");
    }
  };

  const paginatedRecords = records.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "calc(100vh - 64px)", py: 4 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={1.5}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800} color="#0f172a">
              Return Laptop
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Log hardware returns and automatically mark units back as Available in inventory.
            </Typography>
          </Box>
          <Chip
            label={`${records.length} Active Allocations`}
            sx={{ bgcolor: "#fef3c7", color: "#b45309", fontWeight: 700 }}
          />
        </Stack>

        <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f8fafc" }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                    LAPTOP CODE
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                    ISSUED DATE & TIME
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                    ISSUED HALL
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>
                    ACTION
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedRecords.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                      <Typography variant="body1" fontWeight={600} color="text.secondary">
                        All laptops have been returned!
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRecords.map((row) => (
                    <TableRow key={row.laptopCode} hover sx={{ "&:last-child td": { borderBottom: 0 } }}>
                      <TableCell sx={{ fontWeight: 700, fontFamily: "monospace" }}>
                        {row.laptopCode}
                      </TableCell>
                      <TableCell sx={{ fontFamily: "monospace", color: "#334155" }}>
                        {row.issuedDateTime}
                      </TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={row.issuedTo}
                          sx={{ bgcolor: "#e0f2fe", color: "#0369a1", fontWeight: 700 }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<AssignmentReturnIcon />}
                          onClick={() => returnLaptop(row.laptopCode, row.issuedDateTime)}
                          sx={{
                            bgcolor: "#0d9488",
                            textTransform: "none",
                            fontWeight: 700,
                            borderRadius: 2,
                            "&:hover": { bgcolor: "#0f766e" },
                          }}
                        >
                          Log Return
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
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
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Paper>
      </Container>

      <DialogBox
        open={dialogOpen}
        handleClose={() => setDialogOpen(false)}
        message="Laptop Returned Successfully"
      />
      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
};
