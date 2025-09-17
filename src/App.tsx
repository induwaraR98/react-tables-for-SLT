// App.tsx
import { Routes, Route, Link } from "react-router-dom";
import { Button, Stack } from "@mui/material";
import DistributionTable from "./DistributionTable";
import SalesTable from "./SalesTable";

// Sample data for Distribution Table
const distributionData = [
  { category: "Hardware", incidents: 25, percentage: 30 },
  { category: "Software", incidents: 35, percentage: 42 },
  { category: "Network", incidents: 15, percentage: 18 },
];

// Sample data for Sales Table
const salesData = [
  { category: "Online Sales", incidentCount: 150, percentage: 30 },
  { category: "In-Store Sales", incidentCount: 200, percentage: 40 },
  { category: "Wholesale", incidentCount: 75, percentage: 15 },
  { category: "Returns", incidentCount: 25, percentage: 5 },
  { category: "Discounts", incidentCount: 50, percentage: 10 },
];

function App() {
  return (
    <div style={{ padding: "40px" }}>
      {/* Navigation */}
      <Stack direction="row" spacing={2} marginBottom={3}>
        <Button variant="contained" component={Link} to="/distribution">
          Distribution Table
        </Button>
        <Button variant="contained" component={Link} to="/sales">
          Sales Table
        </Button>
      </Stack>

      {/* Routes */}
      <Routes>
        <Route
          path="/distribution"
          element={<DistributionTable data={distributionData} />}
        />
        <Route path="/sales" element={<SalesTable data={salesData} />} />
        <Route path="*" element={<h2>Select a table from above</h2>} />
      </Routes>
    </div>
  );
}

export default App;
