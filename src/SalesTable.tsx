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

interface SalesRow {
  category: string;
  incidentCount: number;
  percentage: number;
}

interface SalesTableProps {
  data: SalesRow[];
}

const SalesTable: React.FC<SalesTableProps> = ({ data }) => {
  const [search, setSearch] = useState("");

  const filteredData = data.filter((row) =>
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
        justifyContent: "center",
        p: 3,
        bgcolor: "#fff",
      }}
    >
      {/* Title */}
      <Typography
        variant="h5"
        sx={{ mb: 2, fontWeight: "bold", color: "#000", alignSelf: "flex-start" }}
      >
        Category Item : Sales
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
    width: "80%", // ⬅️ set width to 80%
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
    },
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
            <TableRow sx={{ height: 100 }}>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  color: "#000",
                  bgcolor: "#66bb6a",
                  fontSize: "1.5rem",
                  padding: "24px 16px",
                }}
              >
                Category Item
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  color: "#000",
                  bgcolor: "#66bb6a",
                  fontSize: "1.5rem",
                  padding: "24px 16px",
                }}
              >
                Incident Count
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  color: "#000",
                  bgcolor: "#66bb6a",
                  fontSize: "1.5rem",
                  padding: "24px 16px",
                }}
              >
                Percentage
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index} sx={{ bgcolor: "#a5d6a7", height: 100 }}>
                <TableCell sx={{ fontSize: "1.3rem" }}>{row.category}</TableCell>
                <TableCell sx={{ fontSize: "1.3rem" }}>
                  {row.incidentCount}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Typography sx={{ fontSize: "1.3rem", fontWeight: 500 }}>
                      {row.percentage}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={row.percentage}
                      sx={{
                        flex: 1,
                        height: 30,
                        borderRadius: 15,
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

      {/* Close button */}
      <Box sx={{ mt: 3, textAlign: "right", width: "90%" }}>
        <Button
          variant="contained"
          sx={{
            bgcolor: "#d1c4e9",
            color: "#000",
            textTransform: "none",
            borderRadius: "14px",
            fontWeight: "bold",
            px: 6,
            py: 2,
            fontSize: "1.2rem",
            "&:hover": { bgcolor: "#b39ddb" },
          }}
        >
          Close
        </Button>
      </Box>
    </Box>
  );
};

export default SalesTable;
