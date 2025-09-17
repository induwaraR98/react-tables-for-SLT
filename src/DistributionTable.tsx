import React from "react";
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
} from "@mui/material";
import { useNavigate } from "react-router-dom";

interface DistributionRow {
  category: string;
  incidentCount: number;
  percentage: number;
}

interface DistributionTableProps {
  data: DistributionRow[];
}

const DistributionTable: React.FC<DistributionTableProps> = ({ data }) => {
  const navigate = useNavigate();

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
        bgcolor: "#f0f0f0", // same background
      }}
    >
      <Typography
        variant="h4"
        sx={{ mb: 3, fontWeight: "bold", color: "#000" }}
      >
        Distribution by SubCategory
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "16px",
          overflow: "hidden",
          bgcolor: "#a5d6a7",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
          width: "80%",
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
                Category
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
                Incidents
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
            {data.map((row, index) => (
              <TableRow
                key={index}
                sx={{
                  bgcolor: "#a5d6a7",
                  height: 100,
                  cursor: "pointer",
                  "&:hover": { bgcolor: "#81c784" },
                }}
                onClick={() => navigate(`/sales/${row.category}`)} // 👈 click row to navigate
              >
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

      <Box sx={{ mt: 3, textAlign: "right" }}>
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
          Export PDF
        </Button>
      </Box>
    </Box>
  );
};

export default DistributionTable;
