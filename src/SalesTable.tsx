import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  LinearProgress,
  Box,
  Typography,
  TextField,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

interface SalesRow {
  category: string;
  incidentCount: number;
  percentage: number;
}

const allSalesData: Record<string, SalesRow[]> = {
  Food: [
    { category: "Rice", incidentCount: 20, percentage: 40 },
    { category: "Bread", incidentCount: 10, percentage: 20 },
    { category: "Milk", incidentCount: 20, percentage: 40 },
  ],
  Electronics: [
    { category: "TV", incidentCount: 5, percentage: 25 },
    { category: "Laptop", incidentCount: 10, percentage: 50 },
    { category: "Phone", incidentCount: 5, percentage: 25 },
  ],
};

const SalesTable: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const salesData = allSalesData[categoryName || ""] || [];
  const filteredData = salesData.filter((row) =>
    row.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 3,
        bgcolor: "#fff",
      }}
    >
      {/* Title */}
      <Typography
        variant="h5"
        sx={{ mb: 2, fontWeight: "bold", color: "#000", alignSelf: "flex-start" }}
      >
        Sales for: {categoryName}
      </Typography>

      {/* Search */}
      <TextField
        placeholder="Search by letter"
        variant="outlined"
        size="medium"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 3,
          bgcolor: "#f5f5f5",
          borderRadius: "12px",
          width: "80%", // short search bar
        }}
      />

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "16px",
          overflow: "hidden",
          bgcolor: "#a5d6a7",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
          width: "90%",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ height: 80 }}>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  color: "#000",
                  bgcolor: "#66bb6a",
                  fontSize: "1.2rem",
                }}
              >
                Item
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  color: "#000",
                  bgcolor: "#66bb6a",
                  fontSize: "1.2rem",
                }}
              >
                Incident Count
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  color: "#000",
                  bgcolor: "#66bb6a",
                  fontSize: "1.2rem",
                }}
              >
                Percentage
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index}>
                <TableCell sx={{ fontSize: "1rem" }}>{row.category}</TableCell>
                <TableCell sx={{ fontSize: "1rem" }}>{row.incidentCount}</TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Typography sx={{ fontSize: "1rem", fontWeight: 500 }}>
                      {row.percentage}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={row.percentage}
                      sx={{
                        flex: 1,
                        height: 20,
                        borderRadius: 10,
                        bgcolor: "#c8e6c9",
                        "& .MuiLinearProgress-bar": {
                          bgcolor: "#2e7d32",
                        },
                      }}
                    />
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Back button */}
      <Box sx={{ mt: 3, width: "90%", textAlign: "right" }}>
        <Button
          variant="contained"
          onClick={() => navigate("/")}
          sx={{
            bgcolor: "#d1c4e9",
            color: "#000",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          Back
        </Button>
      </Box>
    </Box>
  );
};

export default SalesTable;
